import { ChangeDetectionStrategy, Component, computed, inject, signal, type OnDestroy, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { AuditPage as AuditPageData, AuditRecord, AuditSearch, AuditStage } from '../../../../../../libs/contracts/src';
import { interfaceLocale } from '../../core/i18n/locale';
import { ui } from '../../core/i18n/ui-messages';
import { AuditApi } from './audit-api';
import { WorkspaceStore } from '../workspace/workspace-store';
import { DataTable, type TableColumn, type TableMenuAction, type TablePageRequest } from '../../shared/data-table/data-table';
import { downloadJson } from '../../shared/data-table/download-json';
import { HlmBadge } from '../../shared/helm/hlm-badge';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmCard } from '../../shared/helm/hlm-card';
import { HlmNativeSelect } from '../../shared/helm/hlm-field';
import { PageHeader } from '../../shared/studio-ui';
import { Icon } from '../../shared/icon/icon';
import { formatTimestamp } from '../../shared/format-timestamp';
import { Notifications } from '../../core/notifications';
import { AuditDetailSheet } from './audit-detail-sheet';

const emptyPage: AuditPageData = {
  items: [],
  page: 1,
  pageSize: 10,
  total: 0,
  hasMore: false,
  totals: { runs: 0, input: 0, output: 0 },
};

@Component({
  selector: 'studio-audit-page',
  imports: [DataTable, FormsModule, HlmBadge, HlmButton, HlmCard, HlmNativeSelect, PageHeader, Icon, AuditDetailSheet],
  templateUrl: './audit-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuditPage implements OnInit, OnDestroy {
  private readonly api = inject(AuditApi);
  private readonly workspace = inject(WorkspaceStore);
  private readonly notifications = inject(Notifications);

  protected readonly ui = ui;
  protected readonly title = $localize`:@@auditTitle:Audit`;
  protected readonly description = $localize`:@@auditDescription:Review model usage and outcomes across generation runs.`;
  protected readonly heading = $localize`:@@auditRuns:Generation runs`;
  protected readonly searchLabel = $localize`:@@auditSearch:Search audit records`;
  protected readonly rowActionsLabel = $localize`:@@auditRowActions:Audit record actions`;
  protected readonly bulkActionsLabel = $localize`:@@auditBulkActions:Selected audit record actions`;
  protected readonly pagesLabel = $localize`:@@auditPages:Audit pages`;
  protected readonly detailsLabel = $localize`:@@auditDetailsAction:View audit details`;
  protected readonly seeDocumentLabel = $localize`:@@auditSeeDocument:See document`;
  protected readonly filterStageLabel = $localize`:@@auditFilterStage:Filter by stage`;
  protected readonly noRuns = $localize`:@@auditNoRuns:No generation attempts yet`;
  protected readonly noMatches = $localize`:@@auditNoMatches:No matching audit records`;
  protected readonly emptyDescription = $localize`:@@auditEmptyDescription:Generation attempts will appear here, including failed attempts.`;
  protected readonly tryDifferent = $localize`:@@auditTryDifferent:Try a different search or stage.`;
  protected readonly stages: readonly { value: 'all' | AuditStage; label: string }[] = [
    { value: 'all', label: $localize`:@@auditAllStages:All stages` },
    { value: 'queued', label: ui('Queued') },
    { value: 'retrieving', label: ui('Finding source excerpts') },
    { value: 'generating', label: ui('Writing your draft') },
    { value: 'validating', label: ui('Checking structure and points') },
    { value: 'succeeded', label: ui('succeeded') },
    { value: 'failed', label: ui('failed') },
  ];
  protected readonly columns: readonly TableColumn<AuditRecord>[] = [
    { id: 'title', label: $localize`:@@auditDocument:Document`, value: (item) => item.title },
    { id: 'model', label: $localize`:@@auditModel:Model`, width: '150px', value: (item) => item.model },
    { id: 'stage', label: $localize`:@@auditStage:Stage`, width: '128px', value: (item) => item.stage },
    {
      id: 'created',
      label: $localize`:@@auditTimestamp:Timestamp`,
      width: '170px',
      value: (item) => Date.parse(item.created),
      sortDirection: 'descending',
    },
    {
      id: 'duration',
      label: $localize`:@@auditDuration:Duration`,
      width: '100px',
      alignEnd: true,
      value: (item) => item.duration ?? -1,
    },
    {
      id: 'input',
      label: $localize`:@@auditInputTokens:Input tokens`,
      width: '112px',
      alignEnd: true,
      value: (item) => item.usage?.input ?? -1,
    },
    {
      id: 'output',
      label: $localize`:@@auditOutputTokens:Output tokens`,
      width: '112px',
      alignEnd: true,
      value: (item) => item.usage?.output ?? -1,
    },
  ];
  protected readonly defaultSort = { column: 'created', direction: 'descending' } as const;
  protected readonly rowActions = (item: AuditRecord): readonly TableMenuAction[] => [
    { label: this.detailsLabel, icon: 'audit', run: () => this.showDetails(item) },
    { label: this.seeDocumentLabel, icon: 'arrow', run: () => this.openDocument(item) },
  ];
  protected readonly selectedRecord = signal<AuditRecord | undefined>(undefined);
  protected readonly page = signal<AuditPageData>(emptyPage);
  protected readonly loading = signal(true);
  protected readonly error = signal('');
  protected readonly exporting = signal(false);
  protected stage: 'all' | AuditStage = 'all';
  protected search = '';
  private pageRequest: TablePageRequest = { page: 1, size: 10, sort: this.defaultSort };
  protected readonly pageNumber = signal(1);
  private requestToken = 0;
  private searchTimer?: ReturnType<typeof setTimeout>;

  protected readonly remotePage = computed(() => ({
    page: this.pageNumber(),
    hasMore: this.page().hasMore,
    total: this.page().total,
  }));
  protected readonly tableItems = computed(() => (this.loading() || this.error() ? [] : this.page().items));
  protected readonly summaryLabel = (item: AuditRecord) =>
    [
      item.settings.documentType || ui(item.settings.kind),
      item.settings.subject,
      item.settings.grade,
    ]
      .filter(Boolean)
      .join(' · ');

  ngOnInit() {
    void this.loadPage(1);
  }

  ngOnDestroy() {
    this.requestToken++;
    clearTimeout(this.searchTimer);
  }

  protected filterChanged() {
    clearTimeout(this.searchTimer);
    this.requestToken++;
    this.loading.set(true);
    this.searchTimer = setTimeout(() => void this.loadPage(1), 180);
  }

  protected async loadPage(pageNumber: number) {
    const token = ++this.requestToken;
    this.loading.set(true);
    this.error.set('');
    const pageSize = this.pageRequest.size;
    const sort = this.pageRequest.sort;
    const direction = sort.direction;
    const sortColumns: Record<string, AuditSearch['sort']> = {
      created: 'created',
      title: 'title',
      model: 'model',
      stage: 'stage',
      input: 'input',
      output: 'output',
      duration: 'duration',
    };
    const sortColumn = sortColumns[sort.column] ?? 'created';
    try {
      let page = await this.api.search({
        query: this.search.trim(),
        ...(this.stage === 'all' ? {} : { stage: this.stage }),
        page: pageNumber,
        pageSize,
        sort: sortColumn,
        direction,
      });
      while (token === this.requestToken && pageNumber > 1 && page.items.length === 0) {
        pageNumber--;
        page = await this.api.search({
          query: this.search.trim(),
          ...(this.stage === 'all' ? {} : { stage: this.stage }),
          page: pageNumber,
          pageSize,
          sort: sortColumn,
          direction,
        });
      }
      if (token !== this.requestToken) return;
      this.pageNumber.set(pageNumber);
      this.page.set(page);
    } catch (error) {
      if (token === this.requestToken) this.error.set(error instanceof Error ? error.message : String(error));
    } finally {
      if (token === this.requestToken) this.loading.set(false);
    }
  }

  protected changePage(request: TablePageRequest) {
    clearTimeout(this.searchTimer);
    this.pageRequest = request;
    void this.loadPage(request.page);
  }

  protected clearFilters() {
    this.search = '';
    this.stage = 'all';
    this.filterChanged();
  }

  protected retryPage() {
    void this.loadPage(this.pageNumber());
  }

  protected get hasFilters() {
    return !!this.search.trim() || this.stage !== 'all';
  }

  protected showDetails(item: AuditRecord) {
    this.selectedRecord.set(item);
  }

  protected closeDetails() {
    this.selectedRecord.set(undefined);
  }

  protected openDocument(item: AuditRecord) {
    this.closeDetails();
    void this.workspace.open(item.documentId, 'audit', true);
  }

  protected exportRecords(items: readonly AuditRecord[]) {
    if (this.exporting() || !items.length) return;
    this.exporting.set(true);
    try {
      downloadJson('classroom-studio-audit.json', items);
    } catch (error) {
      this.notifications.error(
        error instanceof Error ? error.message : $localize`:@@auditExportFailed:Could not export the selected audit records.`,
      );
    } finally {
      this.exporting.set(false);
    }
  }

  protected number(value: number) {
    return new Intl.NumberFormat(interfaceLocale).format(value);
  }

  protected duration(value?: number) {
    return value === undefined
      ? '—'
      : this.number(value / 1000) + ui(' s');
  }

  protected time = formatTimestamp;
}
