import { isActive, summarizeJob, type Job, type JobSummary } from '../../../../../../libs/contracts/src';
import type { Notifications } from '../../core/notifications';
import { ui } from '../../core/i18n/ui-messages';

export class GenerationTracker {
  private summaries: JobSummary[] = [];
  private readonly discardedPreviews = new Set<string>();
  private revision = 0;
  private trackedJob?: { id: string; stage?: Job['stage']; reviewStep?: Job['reviewStep'] };

  constructor(
    private readonly notifications: Notifications,
    private readonly actions: { audit(): void; editor(): void; fix(): void; retry(): void },
  ) {}

  get jobs(): readonly JobSummary[] {
    return this.summaries;
  }

  get epoch() {
    return this.revision;
  }

  // A poll started before a submission or document switch can be missing the latest job.
  update(jobs: JobSummary[], epoch: number) {
    if (epoch !== this.revision) return false;
    this.summaries = jobs.map((job) => this.discardedPreviews.has(job.id) ? { ...job, hasPreview: false } : job);
    return true;
  }

  reset() {
    this.notifications.dismiss('generation-progress');
    this.trackedJob = undefined;
    this.summaries = [];
    this.discardedPreviews.clear();
    ++this.revision;
  }

  get active() {
    return this.jobs.find(isActive);
  }

  get recent(): JobSummary | undefined {
    return this.jobs[0];
  }

  discardedPreview(id: string) {
    this.discardedPreviews.add(id);
    this.summaries = this.summaries.map((job) => job.id === id ? { ...job, hasPreview: false } : job);
  }

  submitted(job: Job) {
    ++this.revision;
    // Polling can discover this job before POST returns. Keep that newer
    // stage and its notification instead of replaying the queued snapshot.
    if (!this.jobs.some((item) => item.id === job.id)) {
      this.trackedJob = { id: job.id };
      this.summaries = [summarizeJob(job), ...this.jobs];
    }
  }

  syncToast() {
    const active = this.active;
    if (active) {
      if (
        this.trackedJob?.id === active.id &&
        this.trackedJob.stage === active.stage &&
        this.trackedJob.reviewStep === active.reviewStep
      )
        return;
      this.trackedJob = { id: active.id, stage: active.stage, reviewStep: active.reviewStep };
      const label =
        active.reviewStep === 'checkingSources'
          ? $localize`:@@reviewCheckingSources:Checking sources with Ollama`
          : active.reviewStep === 'askingGemini'
            ? $localize`:@@reviewAskingGemini:Getting a second opinion from Gemini`
            : active.reviewStep === 'revising'
              ? $localize`:@@reviewRevising:Revising the draft`
              : active.stage === 'queued'
                ? ui('Queued')
                : active.stage === 'retrieving'
                  ? ui('Finding source excerpts')
                  : active.stage === 'generating'
                    ? ui('Writing your draft')
                    : ui('Checking structure and points');
      this.notifications.loading(label, {
        id: 'generation-progress',
        description: ui('Progress is saved. You can leave or refresh this page.'),
        action: { label: ui('View audit'), onClick: () => this.actions.audit() },
      });
      return;
    }
    if (!this.trackedJob) return;
    const completed = this.jobs.find((job) => job.id === this.trackedJob?.id);
    this.trackedJob = undefined;
    if (completed?.stage === 'failed') {
      this.notifications.error(ui('Last attempt failed'), {
        id: 'generation-progress',
        description: ui(completed.error),
        action: completed.repairable
          ? {
              label: $localize`:@@examFixRubric:Fix with AI`,
              onClick: () => this.actions.fix(),
            }
          : { label: ui('View audit'), onClick: () => this.actions.audit() },
        cancel: { label: ui('Retry'), onClick: () => this.actions.retry() },
      });
    } else if (completed?.stage === 'succeeded') {
      this.notifications.success(
        completed.settings.adaptation
          ? $localize`:@@simplerWordingReady:Your simpler wording preview is ready.`
          : completed.settings.questionId
            ? $localize`:@@replacementReady:Your replacement question is ready to review.`
            : ui('Your draft is ready to review.'),
        {
          id: 'generation-progress',
          action: { label: ui('Open editor'), onClick: () => this.actions.editor() },
          ...(completed.settings.review
            ? { cancel: { label: ui('View audit'), onClick: () => this.actions.audit() } }
            : {}),
        },
      );
    } else this.notifications.dismiss('generation-progress');
  }
}
