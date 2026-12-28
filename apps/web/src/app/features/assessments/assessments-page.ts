import { BulkDelete } from '../../shared/data-table/bulk-delete';
import { DocumentExport } from '../documents/document-export';
import { output, ChangeDetectionStrategy, Component, computed, inject, input, resource, signal, viewChild } from '@angular/core';
import { initialSettings, isExamPlan, type DocumentSummary } from '../../../../../../libs/contracts/src';
import { interfaceLocale } from '../../core/i18n/locale';
import { ui } from '../../core/i18n/ui-messages';
import { DataTable, type TableColumn, type TableMenuAction } from '../../shared/data-table/data-table';
import { Icon } from '../../shared/icon/icon';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmNativeSelect } from '../../shared/helm/hlm-field';
import { PageHeader, Skeleton, StatusBadge } from '../../shared/studio-ui';
import { CreateDocument } from '../documents/create-document';
import { DocumentsApi } from '../documents/documents-api';
import { WorkspaceStore } from '../workspace/workspace-store';
import { AssessmentProgress } from './assessment-progress';

function isAssessment(item: DocumentSummary) {
  const brief = { ...initialSettings(item.kind).brief, documentType: item.documentType };
  return isExamPlan(brief) || item.kind === 'Quiz';
}

@Component({
  selector: 'studio-assessments-page',
  imports: [BulkDelete, AssessmentProgress, CreateDocument, DataTable, HlmButton, HlmNativeSelect, Icon, PageHeader, Skeleton, StatusBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [DocumentExport],
  templateUrl: './assessments-page.html',
})
export class AssessmentsPage {
  protected readonly deleteLabel = $localize`:@@deleteAssessments:Delete selected assessments`;
  protected readonly deleteItem = (item: DocumentSummary) => this.api.remove(item.id, item.updated);
  readonly documentsRemoved = output<readonly DocumentSummary[]>();
  protected itemsRemoved(deleted: readonly DocumentSummary[]) {
    for (const item of deleted) this.table()?.deselect(item.id);
    if (this.classDocuments()) this.documentsRemoved.emit(deleted);
    else {
      const ids = new Set(deleted.map(item => item.id));
      this.exams.update(rows => rows?.filter(item => !ids.has(item.id)));
    }
  }

  readonly classDocuments = input<DocumentSummary[]>();
  private readonly api = inject(DocumentsApi);
  protected readonly vm = inject(WorkspaceStore);
  protected readonly ui = ui;
  protected readonly matchesLabel = $localize`:@@assessmentNoMatch:No assessments match these filters.`;
  protected readonly exporter = inject(DocumentExport);
  protected readonly allExams = computed(() => this.exams.value() ?? []);
  protected readonly showCreate = signal(false);
  protected readonly search = signal('');
  protected readonly classId = signal('');
  protected readonly status = signal('');
  protected readonly table = viewChild.required(DataTable);
  protected readonly date = new Intl.DateTimeFormat(interfaceLocale, { dateStyle: 'medium' });
  protected readonly parseDate = Date.parse;
  protected readonly order = { column: 'updated', direction: 'descending' } as const;
  protected readonly columns: TableColumn<DocumentSummary>[] = [
    { id: 'title', label: $localize`:@@assessmentTitle:Assessment`, value: item => item.title },
    { id: 'type', label: ui('Type'), optional: true, value: item => item.documentType?.title ?? ui(item.kind) },
    { id: 'class', label: $localize`:@@assessmentClass:Class`, optional: true, value: item => item.context?.classTitle ?? '' },
    { id: 'status', label: ui('Status'), optional: true, value: item => item.status },
    { id: 'progress', label: $localize`:@@assessmentProgress:Approved papers / submitted`, width: '200px' },
    { id: 'updated', label: ui('Updated'), optional: true, width: '140px', sortDirection: 'descending', value: item => Date.parse(item.updated) },
  ];
  protected readonly actions = (item: DocumentSummary): TableMenuAction[] => [
    { label: $localize`:@@documentTableOpen:Open document`, run: () => this.open(item) },
    { label: $localize`:@@subTab:Submissions`, run: () => void this.vm.open(item.id, 'submissions', true) },
  ];

  // The search endpoint filters by a single type ID. Custom exam types use the shared brief policy.
  protected readonly exams = resource({
    params: () => ({ documents: this.classDocuments() }),
    loader: async ({ params, abortSignal }) => {
      if (params.documents) return params.documents.filter(isAssessment);
      const exams = new Map<string, DocumentSummary>();
      const query = new URLSearchParams({ pageSize: '50', sort: 'updated', direction: 'descending' });
      for (let page = 1; ; page++) {
        abortSignal.throwIfAborted();
        query.set('page', String(page));
        const result = await this.api.search(query);
        for (const item of result.items.filter(isAssessment)) exams.set(item.id, item);
        if (!result.hasMore) return [...exams.values()];
      }
    },
  });

  protected readonly classes = computed(() => {
    const classes = new Map<string, string>();
    for (const item of this.allExams()) {
      if (item.context) classes.set(item.context.classId, item.context.classTitle);
    }
    return [...classes].sort((a, b) => a[1].localeCompare(b[1], interfaceLocale));
  });

  protected readonly filtered = computed(() => {
    const query = this.search().trim().toLocaleLowerCase(interfaceLocale);
    const classId = this.classId();
    const status = this.status();
    return this.allExams().filter(item => {
      if (classId && item.context?.classId !== classId) return false;
      if (status && item.status !== status) return false;
      const fields = [item.title, item.context?.classTitle, item.subject, item.documentType?.title ?? ui(item.kind)];
      return fields.join(' ').toLocaleLowerCase(interfaceLocale).includes(query);
    });
  });

  protected clearFilters() {
    this.search.set('');
    this.classId.set('');
    this.status.set('');
    this.table().resetPage();
  }

  protected open(item: DocumentSummary) {
    void this.vm.open(item.id, item.status === 'Planning' ? 'brief' : 'editor', true);
  }
}
