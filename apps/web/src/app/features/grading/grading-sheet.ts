import { ChangeDetectionStrategy, Component, HostListener, inject, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { totalPoints, type Revision, type Score } from '../../../../../../libs/contracts/src';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmSheet } from '../../shared/helm/hlm-sheet';
import { HlmInput, HlmTextarea } from '../../shared/helm/hlm-field';
import { interfaceLocale } from '../../core/i18n/locale';
import { gradingCopy } from './grading-copy';
import { GradingApi } from './grading-api';
import { GradingStore } from './grading-store';
import { WorkspaceStore } from '../workspace/workspace-store';
@Component({
  selector: 'studio-grading-sheet',
  imports: [FormsModule, HlmButton, HlmSheet, HlmInput, HlmTextarea],
  providers: [GradingApi, GradingStore],
  templateUrl: './grading-sheet.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      fieldset {
        min-width: 0;
      }
      article,
      details {
        border: 1px solid var(--border);
        padding: 1rem;
        border-radius: 0.6rem;
      }
      summary {
        cursor: pointer;
      }
      label {
        display: grid;
        gap: 0.35rem;
      }
      p,
      blockquote {
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }
      blockquote {
        padding: 0.5rem;
        border-left: 3px solid var(--primary);
      }
      [role='alert'] {
        font-weight: 600;
      }
      input,
      textarea {
        width: 100%;
      }
      textarea {
        min-height: 5rem;
      }
      .totals {
        background: var(--muted);
        padding: 1rem;
        border-radius: 0.6rem;
      }
    `,
  ],
})
export class GradingSheet {
  readonly documentId = input.required<string>();
  readonly revision = input.required<Revision>();
  readonly closed = output<void>();
  protected s = inject(GradingStore);
  protected t = gradingCopy;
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
    this.workspace.gradingHasPendingWork = () => this.s.dirty() || this.s.busy();
    this.s.init(this.documentId(), this.revision().id);
  }
  ngOnDestroy() {
    this.workspace.gradingHasPendingWork = undefined;
  }
  @HostListener('window:beforeunload', ['$event']) guard(event: BeforeUnloadEvent) {
    if (this.s.dirty()) event.preventDefault();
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
    if (
      confirm(
        [
          this.revision().draft.title + ' · ' + (this.revision().versionLabel ?? this.revision().number),
          p.paperCode,
          this.format(p.teacherScore),
          this.t.overrides + ' ' + changes,
          this.t.sure,
        ].join('\n'),
      )
    )
      void this.s.action('finalize', { confirm: true });
  }
  protected remove() {
    if (confirm(this.t.deleteWarn)) void this.s.action('delete');
  }
  protected discard() {
    if (this.s.paper) void this.s.open(this.s.paper.id);
    else void this.s.refresh();
  }
}
