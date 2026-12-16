import { DataTable, type TableColumn, type TableMenuAction, type TablePageRequest } from '../../shared/data-table/data-table';
import { downloadJson } from '../../shared/data-table/download-json';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmNativeSelect } from '../../shared/helm/hlm-field';
import { PageHeader, StatusBadge, designCopy } from '../../shared/studio-ui';
import { interfaceLocale } from '../../core/i18n/locale';
import { ui } from '../../core/i18n/ui-messages';
import { ChangeDetectionStrategy, Component, computed, inject, signal, type OnDestroy, type OnInit } from '@angular/core';
import { CreateDocument } from './create-document';
import { WorkspaceStore } from '../workspace/workspace-store';
import { Icon } from '../../shared/icon/icon';
import { FormsModule } from '@angular/forms';
import type { ClassroomSummary, DocumentPage, DocumentSummary, StudioDocument } from '../../../../../../libs/contracts/src';

import { StudioApi } from '../../core/studio-api';
import { ClassroomsApi } from '../classrooms/classrooms-api';
import { Notifications } from '../../core/notifications';

@Component({
  selector: 'studio-documents-page',
  imports: [DataTable, HlmButton, HlmNativeSelect, FormsModule, Icon, PageHeader, StatusBadge, CreateDocument],
  templateUrl: './documents-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentsPage implements OnInit, OnDestroy {
  protected readonly ui = ui;
  private readonly workspace = inject(WorkspaceStore);

  protected get vm() {
    return this.workspace.view;
  }
  private readonly api = inject(StudioApi);
  private readonly classes = inject(ClassroomsApi);
  private readonly notifications = inject(Notifications);
  protected readonly tableHeading = $localize`:@@ui_5eb6fe96256e:All documents`;
  protected readonly searchLabel = $localize`:@@ui_ef37afa17c14:Search documents`;
  protected readonly rowActionsLabel = $localize`:@@documentActions:Document actions`;
  protected readonly bulkActionsLabel = $localize`:@@documentBulkActions:Selected document actions`;
  protected readonly pagesLabel = $localize`:@@documentPages:Document pages`;
  protected readonly rowActions = (item: DocumentSummary): readonly TableMenuAction[] => [
    { label: $localize`:@@documentTableOpen:Open document`, icon: 'arrow', run: () => this.open(item) },
    {
      label: $localize`:@@typeExportSelected:Export JSON`,
      icon: 'download',
      disabled: this.exporting(),
      run: () => void this.exportDocuments([item]),
    },
  ];
  protected readonly columns: readonly TableColumn<DocumentSummary>[] = [
    { id: 'title', label: $localize`:@@ui_e214b8a29923:Document`, value: (item) => item.title },
    { id: 'type', label: ui('Type'), optional: true, width: '150px', value: (item) => item.documentType?.title ?? ui(item.kind) },
    { id: 'status', label: ui('Status'), optional: true, width: '110px', value: (item) => item.status },
    { id: 'updated', label: ui('Updated'), optional: true, width: '116px', alignEnd: true, sortDirection: 'descending', value: (item) => Date.parse(item.updated) },
  ];
  protected readonly defaultSort = { column: 'updated', direction: 'descending' } as const;
  private pageRequest: TablePageRequest = { page: 1, size: 10, sort: this.defaultSort };
  protected readonly classOptions = signal<ClassroomSummary[]>([]);
  protected readonly page = signal<DocumentPage>({ items: [], hasMore: false });
  protected readonly loading = signal(true);
  protected readonly searchError = signal('');
  protected readonly showCreate = signal(false);
  private readonly pageNumber = signal(1);
  protected readonly remotePage = computed(() => ({
    page: this.pageNumber(),
    hasMore: this.page().hasMore,
    total: this.page().total,
  }));
  protected readonly tableItems = computed(() => this.loading() || this.searchError() ? [] : this.page().items);
  protected readonly exporting = signal(false);
  private requestedPage = 1;
  private searchToken = 0;
  private searchTimer?: ReturnType<typeof setTimeout>;
  protected search = '';
  protected filter = 'All types';
  protected classFilter = 'all';
  protected readonly copy = designCopy;
  protected statusFilter = 'all';
  protected get hasFilters() {
    return !!this.search || this.classFilter !== 'all' || this.filter !== 'All types' || this.statusFilter !== 'all';
  }

  ngOnInit() {
    void this.classes
      .list()
      .then((items) => this.classOptions.set(items.sort((a, b) => a.title.localeCompare(b.title, interfaceLocale))))
      .catch(() => undefined);
    void this.loadPage(1);
  }

  ngOnDestroy() {
    this.searchToken++;
    clearTimeout(this.searchTimer);
  }

  protected filterChanged() {
    clearTimeout(this.searchTimer);
    this.searchToken++;
    this.loading.set(true);
    this.searchTimer = setTimeout(() => {
      void this.loadPage(1);
    }, 180);
  }

  protected async loadPage(number: number) {
    const token = ++this.searchToken;
    this.requestedPage = number;
    this.loading.set(true);
    this.searchError.set('');
    const query = new URLSearchParams({
      query: this.search.trim(),
      page: String(number),
      pageSize: String(this.pageRequest.size),
      sort: this.pageRequest.sort.column,
      direction: this.pageRequest.sort.direction,
    });
    if (this.filter !== 'All types') query.set('type', this.filter);
    if (this.statusFilter !== 'all') query.set('status', this.statusFilter);
    if (this.classFilter !== 'all') query.set('classId', this.classFilter);
    try {
      let page = await this.api.request<DocumentPage>('/documents/search?' + query);
      while (token === this.searchToken && number > 1 && page.items.length === 0) {
        number--;
        query.set('page', String(number));
        page = await this.api.request<DocumentPage>('/documents/search?' + query);
      }
      if (token !== this.searchToken) return;
      this.pageNumber.set(number);
      this.page.set(page);
    } catch (error) {
      if (token === this.searchToken) this.searchError.set(error instanceof Error ? error.message : String(error));
    } finally {
      if (token === this.searchToken) this.loading.set(false);
    }
  }

  protected retryPage() {
    return this.loadPage(this.requestedPage);
  }

  protected sample() {
    void this.workspace.create('Exam', true);
  }

  protected clearFilters() {
    this.search = '';
    this.statusFilter = 'all';
    this.classFilter = 'all';
    this.filter = 'All types';
    this.filterChanged();
  }

  protected changePage(request: TablePageRequest) {
    clearTimeout(this.searchTimer);
    this.pageRequest = request;
    return this.loadPage(request.page);
  }

  protected open(item: DocumentSummary) {
    void this.vm.open(item.id, item.status === 'Planning' ? 'brief' : 'editor', true);
  }

  protected async exportDocuments(items: readonly DocumentSummary[]) {
    if (this.exporting() || !items.length) return;
    this.exporting.set(true);
    try {
      const documents: StudioDocument[] = [];
      for (const item of items) {
        documents.push(await this.api.request<StudioDocument>('/documents/' + encodeURIComponent(item.id)));
      }
      downloadJson('classroom-studio-documents.json', documents);
    } catch (error) {
      this.notifications.error(error instanceof Error ? error.message : $localize`:@@documentsExportFailed:Could not export the selected documents.`);
    } finally {
      this.exporting.set(false);
    }
  }

  protected readonly summaryLabel = (item: DocumentSummary) => {
    if (item.context) return [item.context.classTitle, item.context.lessonTitle].filter(Boolean).join(' · ');
    return (
      [item.subject, item.grade].filter(Boolean).join(' · ') ||
      (item.language === 'de' ? $localize`:@@ui_da91388c72d3:German` : $localize`:@@ui_649df08a448e:English`)
    );
  };
  protected shortDate(value: string) {
    return new Date(value).toLocaleDateString(interfaceLocale, { month: 'short', day: 'numeric' });
  }
}
