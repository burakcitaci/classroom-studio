import { BulkDelete } from '../../shared/data-table/bulk-delete';
import {
  computed,
  ElementRef,
  signal,
  viewChild,
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
  input,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  gradeFromPoints,
  totalPoints,
  type DocumentContext,
  type SubmissionRow,
  type Revision,
  type Score,
} from '../../../../../../libs/contracts/src';
import { HlmButton } from '../../shared/helm/hlm-button';
import { TeacherDialog } from '../../shared/teacher-dialog/teacher-dialog';
import { HlmCard } from '../../shared/helm/hlm-card';
import { HlmBadge } from '../../shared/helm/hlm-badge';
import { DataTable, type TableColumn } from '../../shared/data-table/data-table';
import { Icon } from '../../shared/icon/icon';
import { HlmInput, HlmTextarea, HlmNativeSelect } from '../../shared/helm/hlm-field';
import { interfaceLocale } from '../../core/i18n/locale';
import { gradingCopy } from './grading-copy';
import { PaperStudent } from './paper-student';
import { studentCopy } from '../classrooms/student-copy';
import { GradingApi } from './grading-api';
import { GradingStore } from './grading-store';
import { WorkspaceStore } from '../workspace/workspace-store';
type PaperRow = SubmissionRow & { title: string };

@Component({
  selector: 'studio-grading-panel',
  imports: [
    PaperStudent,
    FormsModule,
    HlmButton,
    TeacherDialog,
    DataTable,
    BulkDelete,
    HlmNativeSelect,
    HlmCard,
    HlmBadge,
    Icon,
    HlmInput,
    HlmTextarea,
  ],
  providers: [GradingApi, GradingStore],
  templateUrl: './grading-panel.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block min-w-0' },
  styleUrl: './grading-panel.css',
})
export class GradingPanel {
  readonly context = input<DocumentContext | null>(null);
  protected readonly student = studentCopy;
  protected readonly editing = signal<PaperRow | null>(null);
  protected readonly date = new Intl.DateTimeFormat(interfaceLocale, { timeZone: 'UTC' });
  protected readonly reviewDate = new Intl.DateTimeFormat(interfaceLocale, {
    day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC',
  });
  protected readonly parseDate = Date.parse;
  protected readonly deleting = signal(false);
  protected readonly finalizing = signal<{ paperCode: string; score: string; changes: number } | null>(null);
  protected readonly deleteLabel = $localize`:@@deletePapers:Delete selected papers`;
  protected readonly paperActionsLabel = $localize`:@@paperBulkActions:Selected paper actions`;
  protected readonly deletePaper = (item: PaperRow) => this.s.removePaper(item);
  protected readonly noRowActions = () => [];
  protected readonly paperLabel = (item: PaperRow) =>
    item.title === item.paperCode ? item.title : item.title + ' · ' + item.paperCode;

  protected papersRemoved(rows: readonly PaperRow[]) {
    for (const row of rows) this.table().deselect(row.id);
    void this.s.refresh();
  }

  protected readonly codeLabel = (p: PaperRow) => (p.linkedName || p.studentName ? p.paperCode : '');
  readonly documentId = input.required<string>();
  readonly revision = input.required<Revision>();

  protected s = inject(GradingStore);
  protected t = gradingCopy;
  protected readonly search = signal('');
  protected readonly filter = signal('');
  protected readonly states = ['review', 'grading', 'finalized', 'failed', 'mapping'] as const;
  protected readonly table = viewChild.required(DataTable);
  private readonly fileInput = viewChild.required<ElementRef<HTMLInputElement>>('file');
  protected readonly order = { column: 'status', direction: 'ascending' } as const;
  protected readonly columns: TableColumn<PaperRow>[] = [
    { id: 'title', label: this.student.paperStudent, value: (p) => p.title },
    { id: 'date', label: this.student.examDate, width: '130px', optional: true, value: (p) => p.examDate ?? '' },
    { id: 'status', label: this.t.subStatus, width: '150px', value: (p) => this.states.indexOf(p.state) },
    {
      id: 'ai',
      label: this.t.subGrade,
      optional: true,
      width: '150px',
      alignEnd: true,
      cellClass: 'tabular-nums',
      value: (p) => p.suggestedScore?.earned ?? p.aiSubtotal?.earned ?? -1,
    },
    {
      id: 'teacher',
      label: this.t.subTeacher,
      optional: true,
      width: '150px',
      alignEnd: true,
      cellClass: 'tabular-nums',
      value: (p) => p.teacherScore?.earned ?? -1,
    },
    { id: 'roster', label: this.student.rosterLink, width: '155px' },
  ];
  protected readonly rows = computed(() =>
    this.s.papers().map((p) => ({ ...p, title: p.linkedName || p.studentName || p.paperCode })),
  );

  protected readonly visiblePapers = computed(() => {
    const query = this.search().trim().toLowerCase();
    return this.rows().filter(
      (p) =>
        (!this.filter() || p.state === this.filter()) &&
        [p.paperCode, p.studentName, p.linkedName ?? ''].join(' ').toLowerCase().includes(query),
    );
  });
  protected status(state: PaperRow['state']) {
    return state === 'review' ? this.t.subReview : state === 'finalized' ? this.t.subDone : this.t[state];
  }
  protected inspect(id: string) {
    if (this.s.dirty()) return;
    this.s.index = 0;
    void this.s.open(id);
  }
  get reviewOpen() {
    return !!this.s.paper;
  }
  returnToPapers() {
    if (!this.s.dirty()) void this.s.refresh();
  }
  protected initials(name: string) {
    return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toLocaleUpperCase(interfaceLocale)).join('');
  }
  protected fileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    void this.s.preview(input.files?.[0]);
    input.value = '';
  }
  protected goTo(index: number) {
    this.s.index = index;
    this.focusTask();
  }
  protected acceptAndNext(id: string, points: number) {
    this.s.decide(id, points, true);
    this.s.nextOpen();
    this.focusTask();
  }
  protected scoreChoices(maximum: number) {
    return Array.from({ length: maximum + 1 }, (_, points) => points);
  }
  protected questionResolved(index: number) {
    return this.s.setup!.questions[index].criteria.every((criterion) => !!this.s.decisions[criterion.id]);
  }
  protected questionMissingMark(index: number) {
    return this.s.setup!.questions[index].criteria.some((criterion) => !this.s.decisions[criterion.id] && this.s.suggestion(criterion.id)?.points == null);
  }
  protected get missingMarkCount() {
    return this.s.setup!.questions.filter((_, index) => this.questionMissingMark(index)).length;
  }
  protected get acceptedDecisionCount() {
    return Object.values(this.s.decisions).filter((decision) => decision.action === 'accept').length;
  }
  protected get manualDecisionCount() {
    return Object.values(this.s.decisions).filter((decision) => decision.action === 'manual').length;
  }
  protected jumpToMissingMark() {
    const index = this.s.setup!.questions.findIndex((_, i) => this.questionMissingMark(i));
    if (index >= 0) this.goTo(index);
  }
  protected focusTask() {
    requestAnimationFrame(() => document.getElementById('review-task')?.focus());
  }
  protected get currentScore() {
    const setup = this.s.setup!;
    if (this.s.remaining || !this.maximum) return this.t.pending;
    let earned = 0;
    for (const q of setup.questions) {
      for (const c of q.criteria) {
        const points = this.s.decisions[c.id].points;
        if (!Number.isInteger(points) || points < 0 || points > c.maxPoints) return this.t.pending;
        earned += points;
      }
    }
    return this.format(gradeFromPoints(earned, this.maximum, setup.scale));
  }
  protected get maximum() {
    return totalPoints(this.revision().draft);
  }
  protected evidence(id: string) {
    const text = this.s.answers[id] ?? this.t.missing;
    const ranges = this.s
      .paper!.suggestions.flatMap(({ criterionId, quote }) => {
        if (!criterionId.startsWith(id + '/') || !quote) return [];
        const start = text.indexOf(quote);
        return start < 0 ? [] : [{ start, end: start + quote.length }];
      })
      .sort((a, b) => a.start - b.start);
    const parts = [];
    let offset = 0;
    for (const { start, end } of ranges) {
      if (end <= offset) continue;
      if (start > offset) parts.push({ matched: false, text: text.slice(offset, start) });
      parts.push({ matched: true, text: text.slice(Math.max(start, offset), end) });
      offset = end;
    }
    if (offset < text.length) parts.push({ matched: false, text: text.slice(offset) });
    return parts;
  }
  private workspace = inject(WorkspaceStore);
  ngOnInit() {
    this.workspace.gradingHasPendingWork = () => this.deleting() || this.s.dirty() || this.s.busy();
    this.s.init(this.documentId(), this.revision().id);
  }
  ngOnDestroy() {
    this.workspace.gradingHasPendingWork = undefined;
  }
  get canUpload() {
    const setup = this.s.setup;
    return !!setup && !this.s.original && !setup.issues.length && !this.s.busy();
  }
  openUploadPicker() {
    if (this.canUpload) this.fileInput().nativeElement.click();
  }
  @HostListener('window:beforeunload', ['$event']) guard(event: BeforeUnloadEvent) {
    if (this.deleting() || this.s.dirty()) event.preventDefault();
  }
  protected aiGrade(p: SubmissionRow) {
    if (p.suggestedScore) return this.format(p.suggestedScore);
    if (p.state === 'grading' || p.state === 'failed') return this.t[p.state];
    if (p.aiSubtotal) return this.t.subPartial + ' · ' + p.aiSubtotal.earned + '/' + p.aiSubtotal.possible;
    return this.t.subNoGrade;
  }
  protected format(score: Score | null) {
    return score
      ? [score.earned + '/' + score.possible, score.percent.toLocaleString(interfaceLocale) + '%', score.label]
          .filter(Boolean)
          .join(' · ')
      : this.t.pending;
  }
  protected async finalize() {
    if (this.s.dirty()) await this.s.saveReview();
    const p = this.s.paper;
    if (this.s.dirty() || this.s.error() || !p?.teacherScore || p.state !== 'review') return;
    const changes = p.decisions.filter((d) => {
      const a = p.suggestions.find((s) => s.criterionId === d.criterionId);
      return a?.points != null && a.points !== d.points;
    }).length;
    setTimeout(() => this.finalizing.set({ paperCode: p.paperCode, score: this.format(p.teacherScore!), changes }));
  }
  protected async confirmFinalize() {
    if (!this.finalizing() || this.s.busy()) return;
    await this.s.action('finalize', { confirm: true });
    if (!this.s.error()) this.finalizing.set(null);
  }
  protected remove() {
    if (confirm(this.t.deleteWarn)) void this.s.action('delete');
  }
  protected discard() {
    if (this.s.paper) void this.s.open(this.s.paper.id);
    else void this.s.refresh();
  }
}
