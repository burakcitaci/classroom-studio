import { applyQuestionPreview } from './assessment-edits';
import { HlmCard } from '../../shared/helm/hlm-card';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmField, HlmInput, HlmRadio, HlmTextarea } from '../../shared/helm/hlm-field';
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
  assessmentLimits,
  renumberTaskWarning,
  warningTaskNumber,
  totalPoints,
  scoringGuidance,
  type Assessment,
  type Job,
  type JobSummary,
  type Question,
  type ReadinessIssue,
} from '../../../../../../libs/contracts/src';
import { CdkDropList, type CdkDragDrop } from '@angular/cdk/drag-drop';
import { QuestionCard } from './question-card';
import { questionOperator } from './question-operator';
import { designCopy } from '../../shared/studio-ui';
import { DomSanitizer, type SafeHtml } from '@angular/platform-browser';
import { HlmSheet } from '../../shared/helm/hlm-sheet';

type Section = Assessment['sections'][number];

@Component({
  selector: 'studio-assessment-editor',
  imports: [
    HlmCard,
    HlmButton,
    HlmField,
    HlmInput,
    HlmRadio,
    HlmTextarea,
    HlmBadge,
    FormsModule,
    Icon,
    CdkDropList,
    HlmSheet,
    QuestionCard,
  ],
  templateUrl: './assessment-editor.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssessmentEditor {
  protected readonly score = scoringGuidance;
  protected readonly ui = ui;
  private readonly workspace = inject(WorkspaceStore);
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly printPreview = signal<SafeHtml | undefined>(undefined);
  protected readonly loadingPrintPreview = signal(false);

  protected async openPrintPreview() {
    if (this.vm.hasEditorEdits) {
      this.vm.runAfterQuestionEdits(() => this.openPrintPreview());
      return;
    }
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
  protected get canSaveVersion() {
    const latest = this.vm.revisions[0];
    return this.vm.hasEditorEdits || !latest ||
      JSON.stringify(this.vm.draft) !== JSON.stringify(latest.draft) ||
      JSON.stringify(this.vm.settings) !== JSON.stringify(latest.settings);
  }
  protected readonly points = totalPoints;
  protected readonly copy = designCopy;
  protected readonly showRail = signal(false);
  protected readonly sectionEditing = signal('');
  protected readonly selectedView = signal<'combined' | 'student' | 'key'>('combined');

  protected get multipleOutputs() {
    return this.vm.settings.inclusions?.student !== false && this.vm.settings.inclusions?.teacher !== false;
  }

  protected deliverable() {
    if (this.vm.settings.inclusions?.teacher === false) return 'student';
    if (this.vm.settings.inclusions?.student === false) return 'key';
    return this.selectedView();
  }

  protected get questions() {
    return this.visibleSections.flatMap((section) => section.questions);
  }

  protected get visibleSections() {
    return this.vm.visibleQuestionSections();
  }

  protected get examPlan() {
    return this.vm.examPlan;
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

  protected focusQuestion(questionId: string) {
    const target = document.getElementById('task-' + questionId);
    target?.scrollIntoView({ block: 'center' });
    if (target instanceof HTMLElement) target.focus({ preventScroll: true });
  }

  protected get afbOverview() {
    const target = afbTargets(this.vm.settings.brief);
    if (!this.vm.draft) return;
    const sections = this.vm.draft.sections;
    const total = totalPoints(this.vm.draft);
    const areas = (['I', 'II', 'III'] as const).map((level) => ({
      level,
      assigned: sections.reduce((sum, section) => sum + section.questions
        .filter((question) => questionOperator(question.prompt, section.title).level === level)
        .reduce((points, question) => points + question.points, 0), 0),
    }));
    return {
      areas,
      total,
      balanced: !!target?.valid && total === this.vm.settings.brief.totalPoints &&
        areas.every((area) => area.assigned === target.areas.find((goal) => goal.level === area.level)?.points),
    };
  }

  protected sectionPoints(section: Section) {
    return this.vm.draft?.sections.find((item) => item.id === section.id)?.questions.reduce((sum, question) => sum + question.points, 0) ?? 0;
  }

  protected drop(event: CdkDragDrop<Question[]>, section: Section) {
    if (event.previousIndex === event.currentIndex) return;
    const question = section.questions[event.previousIndex];
    const remaining = section.questions.filter((item) => item.id !== question.id);
    this.vm.stageQuestionMove(question.id, section.id, remaining[event.currentIndex]?.id);
  }
  protected readonly previewJob = signal<Job | undefined>(undefined);
  protected readonly rejectingPreview = signal(false);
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
    const before = draft.sections.flatMap((section) => section.questions.map((task) => task.id));
    edit();
    const after = draft.sections.flatMap((section) => section.questions.map((task) => task.id));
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
    const saved = this.vm.draft?.sections.find((item) => item.id === section.id);
    if (!saved) return;
    this.changeTasks(() => {
      saved.questions.push({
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
    const question = section.questions[index];
    const remaining = section.questions.filter((item) => item.id !== question.id);
    this.vm.stageQuestionMove(question.id, section.id, remaining[next]?.id);
  }

  protected moveTo(section: Section, question: Question, id: string) {
    const destination = this.visibleSections.find((item) => item.id === id);
    if (!destination || destination.id === section.id || destination.questions.length >= assessmentLimits.questionsPerSection) return;
    this.vm.stageQuestionMove(question.id, id);
  }

  protected removeQuestion(section: Section, index: number) {
    const id = section.questions[index]?.id;
    if (!id) return;
    this.removeQuestionById(id);
  }

  private removeQuestionById(id: string) {
    if (this.vm.isQuestionDirty(id)) {
      this.vm.runAfterQuestionEdits(() => this.removeQuestionById(id), id);
      return;
    }
    const saved = this.vm.draft?.sections.find((item) => item.questions.some((question) => question.id === id));
    if (!saved) return;
    this.changeTasks(() => {
      saved.questions.splice(saved.questions.findIndex((item) => item.id === id), 1);
    });
  }

  protected changeSectionTitle(id: string, value: string) {
    this.vm.stageSection(id, 'title', value);
  }

  protected changeSectionInstructions(id: string, value: string) {
    this.vm.stageSection(id, 'instructions', value);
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

  protected async rejectReplacement(job: Job) {
    if (this.rejectingPreview()) return;
    this.rejectingPreview.set(true);
    try {
      await this.vm.discardQuestionPreview(job.id);
      this.previewJob.set(undefined);
    } catch (error) {
      this.notifications.error(error instanceof Error ? error.message : String(error));
    } finally {
      this.rejectingPreview.set(false);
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
    this.vm.change();
    if (await this.vm.saveVersion('Teacher')) {
      try {
        await this.vm.discardQuestionPreview(job.id);
        this.previewJob.set(undefined);
      } catch (error) {
        this.notifications.error(error instanceof Error ? error.message : String(error));
      }
    }
  }
}
