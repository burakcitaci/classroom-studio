import { applyQuestionPreview } from './assessment-edits';
import { HlmCard } from '../../shared/helm/hlm-card';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmField, HlmInput, HlmNativeSelect, HlmRadio, HlmTextarea, HlmCheckbox } from '../../shared/helm/hlm-field';
import { HlmBadge } from '../../shared/helm/hlm-badge';
import { Notifications } from '../../core/notifications';
import { ui } from '../../core/i18n/ui-messages';
import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { WorkspaceStore } from '../workspace/workspace-store';
import { Icon } from '../../shared/icon/icon';
import { FormsModule } from '@angular/forms';
import {
  afbTargets,
  examQualityCheck,
  examStudentInstructions,
  isLegacyGradingPrompt,
  assessmentLimits,
  renumberTaskWarning,
  scoringGuidance,
  warningTaskNumber,
  totalPoints,
  type Assessment,
  type Evidence,
  type Job,
  type JobSummary,
  type Question,
  type ReadinessIssue,
} from '../../../../../../libs/contracts/src';
import { evidenceFor } from './assessment-evidence';
import { CdkDrag, CdkDragHandle, CdkDropList, moveItemInArray, type CdkDragDrop } from '@angular/cdk/drag-drop';
import { designCopy } from '../../shared/studio-ui';
import { DomSanitizer, type SafeHtml } from '@angular/platform-browser';
import { HlmSheet } from '../../shared/helm/hlm-sheet';

type Section = Assessment['sections'][number];

@Component({
  selector: 'studio-assessment-editor',
  imports: [
    HlmCard,
    HlmCheckbox,
    HlmButton,
    HlmField,
    HlmInput,
    HlmNativeSelect,
    HlmRadio,
    HlmTextarea,
    HlmBadge,
    FormsModule,
    Icon,
    CdkDrag,
    CdkDragHandle,
    CdkDropList,
    HlmSheet,
  ],
  templateUrl: './assessment-editor.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssessmentEditor {
  protected readonly ui = ui;
  private readonly workspace = inject(WorkspaceStore);
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly printPreview = signal<SafeHtml | undefined>(undefined);
  protected readonly loadingPrintPreview = signal(false);

  protected async openPrintPreview() {
    if (this.loadingPrintPreview()) return;
    this.loadingPrintPreview.set(true);
    try {
      const html = await this.workspace.loadPrintPreview();
      if (!html) return;
      // The print renderer runs in an opaque sandbox with its own resource policy.
      const policy = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'">`;
      this.printPreview.set(
        this.sanitizer.bypassSecurityTrustHtml('<!doctype html>' + policy + html.replace(/^<!doctype html>/i, '')),
      );
    } finally {
      this.loadingPrintPreview.set(false);
    }
  }

  protected get vm() {
    return this.workspace.view;
  }
  protected readonly points = totalPoints;
  protected readonly scoringGuidance = scoringGuidance;
  private originalScale?: { id: string; rubric: string };

  protected startPointsEdit(question: Question) {
    this.originalScale = { id: question.id, rubric: question.rubric };
  }

  protected changePoints(question: Question, points: number | null) {
    // Scale from the original values even when a multi-digit edit goes through 1 or 0.
    const rubric = this.originalScale?.id === question.id ? this.originalScale.rubric : question.rubric;
    question.points = points ?? 0;
    question.rubric = scoringGuidance({ ...question, rubric });
    this.vm.change();
  }
  protected readonly evidenceFor = evidenceFor;
  protected readonly copy = designCopy;
  protected readonly showRail = signal(false);
  protected readonly selectedView = signal<'combined' | 'student' | 'key'>('combined');
  protected readonly taskSources = signal<Record<string, string[]>>({});

  protected get availableTaskSources() {
    return (this.vm.doc?.sources ?? []).filter((source) =>
      source.status === 'ready' &&
      this.vm.settings.sources.some((selection) =>
        selection.id === source.id && (selection.role === 'content' || selection.role === 'both' || selection.role === 'stimulus')),
    );
  }

  protected selectedTaskSources(question: Question) {
    const available = this.availableTaskSources;
    const chosen = this.taskSources()[question.id];
    if (chosen) return chosen.filter((id) => available.some((source) => source.id === id));
    const cited = new Set(evidenceFor(this.vm.draft, question).map((source) => source.sourceId));
    const matching = available.filter((source) => cited.has(source.id)).map((source) => source.id);
    return matching.length ? matching : available.map((source) => source.id);
  }

  protected toggleTaskSource(question: Question, id: string, checked: boolean) {
    const selected = this.selectedTaskSources(question);
    this.taskSources.update((choices) => ({
      ...choices,
      [question.id]: checked ? [...selected, id] : selected.filter((item) => item !== id),
    }));
  }

  protected get multipleOutputs() {
    return this.vm.settings.inclusions?.student !== false && this.vm.settings.inclusions?.teacher !== false;
  }

  protected deliverable() {
    if (this.vm.settings.inclusions?.teacher === false) return 'student';
    if (this.vm.settings.inclusions?.student === false) return 'key';
    return this.selectedView();
  }

  protected get questions() {
    return this.vm.draft?.sections.flatMap((section) => section.questions) ?? [];
  }

  protected readonly activeTaskId = signal('');

  protected get savedTaskSequence() {
    const sequence = this.vm.doc?.settings.brief.brief;
    return sequence && !isLegacyGradingPrompt(sequence) ? sequence : undefined;
  }

  protected get examPlan() {
    return this.vm.examPlan;
  }

  protected get activeTask() {
    return this.questions.find((question) => question.id === this.activeTaskId()) ?? this.questions[0];
  }

  protected taskNumber(question: Question) {
    return this.questions.indexOf(question) + 1;
  }

  protected get studentInstructions() {
    if (!this.vm.draft) return '';
    return examStudentInstructions(
      this.vm.draft.instructions,
      this.vm.settings.brief,
      this.questions.map((question) => question.prompt),
      this.vm.settings.sources.filter((source) => source.role === 'stimulus').length,
    );
  }

  protected setInstructions(assessment: Assessment, instructions: string) {
    assessment.instructions = instructions;
    this.vm.change();
  }

  protected get sourceGroups() {
    const groups = new Map<string, {
      name: string;
      passages: Map<number, { evidence: Evidence; questions: Question[] }>;
    }>();
    for (const question of this.questions) {
      for (const evidence of evidenceFor(this.vm.draft, question)) {
        const group = groups.get(evidence.sourceId) ?? { name: evidence.name, passages: new Map() };
        const passage = group.passages.get(evidence.ordinal) ?? { evidence, questions: [] };
        if (!passage.questions.includes(question)) passage.questions.push(question);
        group.passages.set(evidence.ordinal, passage);
        groups.set(evidence.sourceId, group);
      }
    }
    return [...groups.values()].map(({ name, passages }) => ({
      name,
      passages: [...passages.values()].sort((a, b) => a.evidence.ordinal - b.evidence.ordinal),
    }));
  }

  protected focusQuestion(questionId: string) {
    this.activeTaskId.set(questionId);
    const target = document.getElementById('task-' + questionId);
    target?.scrollIntoView({ block: 'center' });
    if (target instanceof HTMLElement) target.focus({ preventScroll: true });
  }

  protected sectionAfb(section: Section) {
    return section.title.match(/\bAFB\s*(III|II|I)\b/i)?.[1].toUpperCase();
  }

  protected get afbOverview() {
    const target = afbTargets(this.vm.settings.brief);
    if (!target?.valid || !this.vm.draft) return;
    const sections = this.vm.draft.sections;
    const total = totalPoints(this.vm.draft);
    const areas = target.areas.map((area) => ({
      ...area,
      assigned: sections
        .filter((section) => this.sectionAfb(section) === area.level)
        .reduce((sum, section) => sum + this.sectionPoints(section), 0),
    }));
    return {
      areas,
      total,
      balanced: total === this.vm.settings.brief.totalPoints && areas.every((area) => area.assigned === area.points),
    };
  }

  protected sectionPoints(section: Section) {
    return section.questions.reduce((sum, question) => sum + question.points, 0);
  }

  protected drop(event: CdkDragDrop<Question[]>, section: Section) {
    if (event.previousIndex === event.currentIndex) return;
    this.changeTasks(() => {
      moveItemInArray(section.questions, event.previousIndex, event.currentIndex);
    });
  }
  protected readonly previewJob = signal<Job | undefined>(undefined);
  private readonly notifications = inject(Notifications);
  constructor() {
    effect((onCleanup) => {
      if (!this.workspace.examPreflight()) return;
      const frame = requestAnimationFrame(() => document.getElementById('readiness-issues')?.focus());
      onCleanup(() => cancelAnimationFrame(frame));
    });
  }

  protected qualityCheck(warning: string) {
    return examQualityCheck(warning, this.vm.settings.brief.language);
  }

  // Persist the new ordinal with the draft so reopening it resolves the same task.
  private changeTasks(edit: () => void) {
    const draft = this.vm.draft;
    if (!draft) return;
    const before = this.questions.map((task) => task.id);
    edit();
    const after = this.questions.map((task) => task.id);
    draft.warnings = draft.warnings.map((warning) => renumberTaskWarning(warning, before, after));
    this.vm.change();
  }

  protected warningTask(warning: string) {
    const number = warningTaskNumber(warning);
    return number ? this.questions[number - 1] : undefined;
  }

  protected locateWarning(warning: string) {
    const question = this.warningTask(warning);
    if (question) this.focusQuestion(question.id);
  }

  protected revealReviewNotes() {
    const notes = document.getElementById('draft-review-notes');
    notes?.scrollIntoView({ block: 'center', behavior: 'auto' });
    notes?.focus({ preventScroll: true });
  }

  protected pointsCheckMessage(actual: number, expected: number) {
    return actual < expected
      ? $localize`:@@examMissingPoints:Missing points: ${expected - actual}:difference: (${actual}:actual:/${expected}:expected: assigned).`
      : $localize`:@@examExcessPoints:Points above target: ${actual - expected}:difference: (${actual}:actual:/${expected}:expected: assigned).`;
  }

  protected issueMessage(issue: ReadinessIssue) {
    switch (issue.code) {
      case 'noQuestions':
        return $localize`:@@readyNeedsQuestion:Add a question before marking this version ready.`;
      case 'pointsMismatch':
        return $localize`:@@readyPointsMismatch:The draft has ${issue.actual}:actual: points. The plan calls for ${issue.expected}:expected:.`;
      case 'missingAnswer':
        return $localize`:@@readyMissingAnswer:Question ${issue.question}:question: needs an answer.`;
      case 'rubricPointsMismatch':
        return $localize`:@@examRubricPointsMismatch:Question ${issue.question}:question: rubric points must match its task points.`;
      case 'missingScoring':
        return $localize`:@@readyMissingScoring:Question ${issue.question}:question: needs scoring guidance.`;
    }
  }

  protected focusIssue(issue: ReadinessIssue) {
    if (!('questionId' in issue)) return;
    if (this.deliverable() === 'student') this.selectedView.set('combined');
    requestAnimationFrame(() => document.getElementById((issue.code === 'rubricPointsMismatch' ? 'missingScoring' : issue.code) + '-' + issue.questionId)?.focus());
  }

  protected editBlank() {
    if (!this.vm.draft) {
      this.vm.draft = {
        title: $localize`:@@ui_53d5bfdb3865:Untitled ` + this.vm.typeTitle.toLowerCase(),
        instructions: '',
        sections: [
          { id: crypto.randomUUID(), title: $localize`:@@ui_8238deed4280:Section 1`, instructions: '', questions: [] },
        ],
        teacherNotes: '',
        evidence: [],
        warnings: [],
      };
      this.vm.change();
    }
    this.vm.selectTab('editor');
  }

  protected addSection() {
    if (!this.vm.draft || this.vm.draft.sections.length >= assessmentLimits.sections) return;
    this.vm.draft.sections.push({
      id: crypto.randomUUID(),
      title: $localize`:@@ui_4b82f2bc32ff:Section ` + (this.vm.draft.sections.length + 1),
      instructions: '',
      questions: [],
    });
    this.vm.change();
  }

  protected addQuestion(section: Section) {
    if (section.questions.length >= assessmentLimits.questionsPerSection || this.questions.length >= assessmentLimits.questions)
      return;
    this.changeTasks(() => {
      section.questions.push({
        id: crypto.randomUUID(),
        prompt: $localize`:@@ui_10c979393197:New question`,
        points: 1,
        lines: 3,
        answer: '',
        rubric: '',
        citations: [],
      });
    });
  }

  protected move(section: Section, index: number, offset: number) {
    const next = index + offset;
    if (next < 0 || next >= section.questions.length) return;
    this.changeTasks(() => {
      [section.questions[index], section.questions[next]] = [section.questions[next], section.questions[index]];
    });
  }

  protected moveTo(section: Section, question: Question, id: string) {
    const destination = this.vm.draft?.sections.find((item) => item.id === id);
    if (!destination || destination === section || destination.questions.length >= assessmentLimits.questionsPerSection) return;
    this.changeTasks(() => {
      section.questions = section.questions.filter((item) => item.id !== question.id);
      destination.questions.push(question);
    });
  }

  protected removeQuestion(section: Section, index: number) {
    this.changeTasks(() => {
      section.questions.splice(index, 1);
    });
  }

  protected removeSection(index: number) {
    if (this.vm.draft && this.vm.draft.sections.length > 1 && !this.vm.draft.sections[index].questions.length) {
      this.vm.draft.sections.splice(index, 1);
      this.vm.change();
    }
  }

  protected get pendingPreviews() {
    return this.vm.jobs.filter(
      (job) =>
        job.hasPreview &&
        this.vm.draft?.sections.some((section) =>
          section.questions.some((question) => question.id === job.settings.questionId),
        ),
    );
  }

  protected async previewReplacement(summary: JobSummary) {
    try {
      this.previewJob.set(await this.vm.loadJob(summary.id));
    } catch (error) {
      this.notifications.error(error instanceof Error ? error.message : String(error));
    }
  }

  protected fixWarning(warning: string) {
    const question = this.warningTask(warning);
    if (question) void this.vm.generate(question, false, 'rubric', this.qualityCheck(warning));
  }

  protected async replaceQuestion(job: Job) {
    if (this.vm.busy || !this.vm.draft) return;
    const outcome = applyQuestionPreview(this.vm.draft, job);
    if (outcome === 'stale') {
      this.notifications.error(
        $localize`:@@examTaskPreviewStale:This task changed. Run the task edit again before applying it.`,
      );
      return;
    }
    if (outcome === 'evidence') {
      this.notifications.error(
        $localize`:@@examTaskEvidenceLimit:This task edit could not add its source passages. Remove unused evidence or retry with fewer sources.`,
      );
      return;
    }
    if (outcome === 'missing') return;
    this.vm.draft = outcome;
    this.previewJob.set(undefined);
    this.vm.change();
    await this.vm.saveVersion('Teacher');
  }
}
