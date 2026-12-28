import { ChangeDetectionStrategy, Component, inject, input, resource } from '@angular/core';
import { totalPoints, type SubmissionRow } from '../../../../../../libs/contracts/src';
import { ui } from '../../core/i18n/ui-messages';
import { HlmButton } from '../../shared/helm/hlm-button';
import { DocumentsApi } from '../documents/documents-api';
import { GradingApi } from '../grading/grading-api';
import { gradingCopy } from '../grading/grading-copy';
import { approvedVersions, finalizedScores } from '../grading/review-summary';
import { WorkspaceStore } from '../workspace/workspace-store';

@Component({
  selector: 'studio-assessment-progress',
  providers: [GradingApi],
  imports: [HlmButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (progress.error()) {
      <small class="block" role="alert" i18n="@@assessmentProgressFailure">Could not load grading progress.</small>
      <button hlmBtn variant="outline" size="sm" (click)="$event.stopPropagation(); progress.reload()">{{ ui('Retry') }}</button>
    } @else if (progress.isLoading()) {
      <span role="status" i18n="@@assessmentLoading">Loading papers…</span>
    } @else if (progress.value(); as result) {
      <small class="block" i18n="@@assessmentVersion">Version {{ result.version }} · {{ result.points }} points</small>
      @if (result.examDate) {
        <time class="block" [attr.datetime]="result.examDate" i18n="@@assessmentTaken">Exam date · {{ result.examDate }}</time>
      }
      <button hlmBtn variant="link" size="sm" (click)="$event.stopPropagation(); vm.open(documentId(), 'submissions', true)">
        @if (result.count) {
          <span>{{ result.approved }} / {{ result.count }} · {{ result.action }}</span>
        } @else {
          <span i18n="@@assessmentNoPapers">No papers yet · Open submissions</span>
        }
      </button>
    } @else {
      <span i18n="@@assessmentPending">Awaiting exam approval</span>
    }
  `,
})
export class AssessmentProgress {
  readonly documentId = input.required<string>();
  private readonly documents = inject(DocumentsApi);
  private readonly grading = inject(GradingApi);
  protected readonly vm = inject(WorkspaceStore);
  protected readonly ui = ui;
  protected readonly progress = resource({
    params: () => this.documentId(),
    loader: async ({ params, abortSignal }) => {
      const versions = await this.documents.versions(params);
      const approved = approvedVersions(versions)[0];
      if (!approved) return null;
      abortSignal.throwIfAborted();
      this.grading.bind(params, approved.id);
      const papers = await this.grading.list();
      const approvedCount = finalizedScores(papers).length;
      const dates = new Set(papers.map(paper => paper.examDate));
      const examDate = dates.size === 1 ? papers[0].examDate : null;
      return {
        examDate,
        version: approved.versionLabel ?? approved.number,
        points: totalPoints(approved.draft) || '—',
        approved: approvedCount,
        action: this.nextAction(papers, approvedCount),
        count: papers.length,
      };
    },
  });

  private nextAction(papers: readonly SubmissionRow[], approved: number) {
    if (papers.some(paper => paper.state === 'failed')) return gradingCopy.failed;
    if (papers.some(paper => paper.state === 'review')) return gradingCopy.subInspect;
    if (papers.some(paper => paper.state === 'mapping')) return gradingCopy.mapping;
    if (papers.some(paper => paper.state === 'grading')) return gradingCopy.grading;
    return approved === papers.length ? gradingCopy.subDone : gradingCopy.subView;
  }
}
