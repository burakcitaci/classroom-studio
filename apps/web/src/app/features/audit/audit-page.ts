import { BulkDelete } from '../../shared/data-table/bulk-delete';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  viewChild,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import type {
  AuditPage as AuditPageData,
  AuditRecord,
  AuditSearch,
  AuditStage,
} from '../../../../../../libs/contracts/src';
import { interfaceLocale } from '../../core/i18n/locale';
import { ui } from '../../core/i18n/ui-messages';
import { AuditApi } from './audit-api';
import { WorkspaceStore } from '../workspace/workspace-store';
import {
  DataTable,
  type TableColumn,
  type TableMenuAction,
  type TablePageRequest,
} from '../../shared/data-table/data-table';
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

const numberFormat = new Intl.NumberFormat(interfaceLocale);
const durationFormat = new Intl.NumberFormat(interfaceLocale, { maximumFractionDigits: 2 });

@Component({
  selector: 'studio-audit-page',
  imports: [BulkDelete, DataTable, FormsModule, HlmBadge, HlmButton, HlmCard, HlmNativeSelect, PageHeader, Icon, AuditDetailSheet],
  templateUrl: './audit-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuditPage implements OnInit, OnDestroy {
  private readonly table = viewChild(DataTable);
  protected readonly deleteLabel = $localize`:@@deleteRuns:Delete selected runs`;
  protected readonly deleteItem = (item: AuditRecord) => this.api.remove(item.id);
  protected readonly runLabel = (item: AuditRecord) => item.title + ' · ' + item.model + ' · ' + item.id.slice(0, 8);
  protected itemsRemoved(deleted: readonly AuditRecord[]) {
    for (const item of deleted) this.table()?.deselect(item.id);
    this.refreshPage();
  }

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
  protected readonly guidanceLabel = $localize`:@@auditGuidanceRun:Document type guidance`;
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
    ...(item.documentId ? [{ label: this.seeDocumentLabel, icon: 'arrow' as const,
      run: () => this.openDocument(item) }] : []),
  ];
  protected readonly selectedRecord = signal<AuditRecord | undefined>(undefined);
  protected readonly page = signal<AuditPageData | undefined>(undefined);
  protected readonly loading = signal(true);
  protected readonly error = signal('');
  protected readonly exporting = signal(false);
  protected stage: 'all' | AuditStage = 'all';
  protected search = '';
  private pageRequest: TablePageRequest = { page: 1, size: 10, sort: this.defaultSort };
  private requestedPage = 1;
  private requestToken = 0;
  private searchTimer?: ReturnType<typeof setTimeout>;

  protected readonly remotePage = computed(() => ({
    page: this.page()?.page ?? 1,
    hasMore: this.page()?.hasMore ?? false,
    total: this.page()?.total,
  }));
  protected readonly tableItems = computed(() => this.page()?.items ?? []);
  protected readonly summaryLabel = (item: AuditRecord) =>
    item.activityKind === 'documentTypeGuidance'
      ? [this.guidanceLabel, item.sourceName].filter(Boolean).join(' · ')
      : [
        item.settings.adaptation
          ? $localize`:@@simplerWordingTitle:Simpler wording`
          : ui(item.settings.questionId ? 'Question regeneration' : 'Draft generation'),
        item.settings.documentType || ui(item.settings.kind),
        item.settings.subject,
        item.settings.grade,
      ].filter(Boolean).join(' · ');

  ngOnInit() {
    this.search = new URLSearchParams(location.search).get('query')?.slice(0, 240) ?? '';
    void this.loadPage(1);
  }

  ngOnDestroy() {
    this.requestToken++;
    clearTimeout(this.searchTimer);
  }

  protected filterChanged() {
    this.table()?.clearSelection();
    clearTimeout(this.searchTimer);
    this.requestToken++;
    this.requestedPage = 1;
    this.page.set(undefined);
    this.error.set('');
    this.loading.set(true);
    this.searchTimer = setTimeout(() => void this.loadPage(1), 180);
  }

  private async loadPage(pageNumber: number, keepResults = false) {
    clearTimeout(this.searchTimer);
    const token = ++this.requestToken;
    this.requestedPage = pageNumber;
    if (!keepResults) this.page.set(undefined);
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
    const request = {
      query: this.search.trim(),
      stage: this.stage === 'all' ? undefined : this.stage,
      pageSize,
      sort: sortColumn,
      direction,
    };
    try {
      let page = await this.api.search({ ...request, page: pageNumber });
      const lastPage = Math.max(1, Math.ceil(page.total / pageSize));
      if (token === this.requestToken && pageNumber > lastPage) {
        this.requestedPage = lastPage;
        page = await this.api.search({ ...request, page: lastPage });
      }
      if (token !== this.requestToken) return;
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

  protected refreshPage() {
    void this.loadPage(this.requestedPage, true);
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
    if (!item.documentId) return;
    this.closeDetails();
    void this.workspace.open(item.documentId, 'audit', true, item.id);
  }

  protected exportRecords(items: readonly AuditRecord[]) {
    if (this.exporting() || !items.length) return;
    this.exporting.set(true);
    try {
      downloadJson('classroom-studio-audit.json', items);
    } catch (error) {
      this.notifications.error(
        error instanceof Error
          ? error.message
          : $localize`:@@auditExportFailed:Could not export the selected audit records.`,
      );
    } finally {
      this.exporting.set(false);
    }
  }

  protected number(value?: number) {
    return value === undefined ? '—' : numberFormat.format(value);
  }

  protected tokenTotal(part: 'input' | 'output') {
    const totals = this.page()?.totals;
    return this.number(totals?.reported[part] ? totals[part] : undefined);
  }

  protected tokenCoverage(part: 'input' | 'output') {
    const totals = this.page()?.totals;
    if (!totals?.runs) return '';
    const reported = this.number(totals.reported[part]);
    const runs = this.number(totals.runs);
    return $localize`:@@auditTokenCoverage:Reported for ${reported}:reported: of ${runs}:runs: runs`;
  }

  protected duration(value?: number) {
    return value === undefined ? '—' : durationFormat.format(value / 1000) + ui(' s');
  }

  protected time = formatTimestamp;
}
