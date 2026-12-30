import { inject, Injectable, signal, DestroyRef } from '@angular/core';
import {
  type PaperIdentity,
  type Paper,
  type SubmissionRow,
  type GradingSetup,
  type Decision,
  scaleSchema,
} from '../../../../../../libs/contracts/src';
import { WorkspaceStore } from '../workspace/workspace-store';
import { studentCopy } from '../classrooms/student-copy';
import { GradingApi } from './grading-api';
import { ApiError } from '../../core/studio-api';
import { gradingCopy as t } from './grading-copy';
@Injectable()
export class GradingStore {
  private api = inject(GradingApi);
  private workspace = inject(WorkspaceStore);
  private revisionId = '';
  private destroy = inject(DestroyRef);
  private timer?: ReturnType<typeof setTimeout>;
  private retryKey = '';
  private retryInput = '';
  busy = signal(false);
  error = signal('');
  dirty = signal(false);
  setup?: GradingSetup;
  papers = signal<SubmissionRow[]>([]);
  private listTimer?: ReturnType<typeof setTimeout>;
  private current = signal<Paper | undefined>(undefined);
  get paper() {
    return this.current();
  }
  conflict?: Paper;
  original = '';
  studentName = '';
  examDate = '';
  code = '';
  scaleText = '';
  index = 0;
  feedback = '';
  answers: Record<string, string> = {};
  private file?: File;
  decisions: Record<string, Decision> = {};
  constructor() {
    this.destroy.onDestroy(() => {
      clearTimeout(this.timer);
      clearTimeout(this.listTimer);
    });
  }
  init(doc: string, version: string) {
    this.revisionId = version;
    this.api.bind(doc, version);
    this.refresh();
  }
  get active() {
    return this.paper?.state === 'grading';
  }
  private async run(work: () => Promise<void>, message = t.error, conflictMessage = t.conflict) {
    if (this.busy()) return;
    clearTimeout(this.timer);
    clearTimeout(this.listTimer);
    this.busy.set(true);
    this.error.set('');
    this.conflict = undefined;
    try {
      await work();
    } catch (e) {
      const conflict = e instanceof ApiError && e.status === 409;
      this.error.set(conflict ? conflictMessage : message);
      if (this.paper && this.error() === t.conflict) {
        this.conflict = await this.api.get(this.paper.id).catch(() => undefined);
        if (this.conflict?.state === 'finalized' && !this.dirty()) {
          this.display(this.conflict);
          this.error.set('');
          this.conflict = undefined;
        }
      }
    } finally {
      this.busy.set(false);
      this.scheduleProgress();
      this.scheduleList();
    }
  }
  private scheduleList() {
    if (this.destroy.destroyed || this.original || this.error() || !this.papers().some((p) => p.state === 'grading'))
      return;
    this.listTimer = setTimeout(async () => {
      const current = this.papers();
      const stale = () => this.destroy.destroyed || this.busy() || this.original || this.papers() !== current;
      try {
        const updated = await this.api.list();
        if (stale()) return;
        this.setPapers(updated);
        this.scheduleList();
      } catch {
        if (!stale()) this.error.set(t.error);
      }
    }, 2000);
  }
  private setPapers(list: SubmissionRow[]) {
    this.workspace.waitingReviews.update((counts) => ({
      ...counts,
      [this.revisionId]: list.filter((paper) => paper.state === 'review').length,
    }));
    this.papers.set(list);
  }
  private scheduleProgress() {
    const paper = this.paper;
    if (!paper || !this.active || this.destroy.destroyed || this.error()) return;
    this.timer = setTimeout(() => this.checkProgress(paper), 2000);
  }
  private async checkProgress(paper: Paper) {
    // Keep the review interactive. Navigation or reopening the paper supersedes this request.
    const stale = () => this.destroy.destroyed || this.busy() || this.paper !== paper;
    try {
      const updated = await this.api.get(paper.id);
      if (stale()) return;
      if (updated.state !== paper.state || updated.progress !== paper.progress || updated.edit !== paper.edit) {
        this.display(updated);
      }
      this.scheduleProgress();
    } catch {
      if (!stale()) this.error.set(t.error);
    }
  }
  private async load() {
    const [setup, list] = await Promise.all([this.api.setup(), this.api.list()]);
    if (this.destroy.destroyed) return;
    this.setup = setup;
    this.setPapers(list);
    this.scaleText = setup.scale?.map((b) => b.minPercent + ' ' + b.label).join('\n') ?? '';
    this.current.set(undefined);
    this.original = '';
    this.answers = {};
    this.decisions = {};
    this.file = undefined;
    this.feedback = '';
    this.retryInput = '';
    this.dirty.set(false);
  }
  async removePaper(paper: Pick<SubmissionRow, 'id' | 'edit'>) {
    if (this.busy() || this.dirty() || this.paper) throw new Error(t.conflict);
    await this.api.remove(paper);
  }

  refresh() {
    return this.run(() => this.load());
  }
  private display(p: Paper) {
    if (this.destroy.destroyed) return;
    const previouslyWaiting =
      this.paper?.id === p.id
        ? this.paper.state === 'review'
        : this.papers().some((row) => row.id === p.id && row.state === 'review');
    if (previouslyWaiting !== (p.state === 'review')) {
      this.workspace.waitingReviews.update((counts) => ({
        ...counts,
        [this.revisionId]: Math.max(0, (counts[this.revisionId] ?? 0) + (p.state === 'review' ? 1 : -1)),
      }));
    }
    this.current.set(p);
    this.original = p.extractedText;
    this.code = p.paperCode;
    this.feedback = p.feedback;
    this.decisions = Object.fromEntries(p.decisions.map((d) => [d.criterionId, d]));
    this.answers = Object.fromEntries(p.answers.map((a) => [a.questionId, a.kind === 'text' ? a.text : '']));
    this.file = undefined;
    this.dirty.set(false);
  }
  open(id: string) {
    return this.run(async () => this.display(await this.api.get(id)));
  }
  preview(file?: File) {
    if (!file) return;
    return this.run(async () => {
      const result = await this.api.preview(file);
      this.studentName = result.header.studentName;
      this.examDate = result.header.examDate ?? '';
      this.file = file;
      this.original = result.extractedText;
      this.code = 'P-' + crypto.randomUUID().slice(0, 8).toUpperCase();
      this.answers = Object.fromEntries(result.candidates.map((a) => [a.questionId, a.kind === 'text' ? a.text : '']));
      this.dirty.set(true);
    }, t.badFile);
  }
  decide(criterionId: string, points: number | null, accept = false) {
    if (points == null) delete this.decisions[criterionId];
    else
      this.decisions[criterionId] = {
        criterionId,
        points,
        action: accept ? 'accept' : 'manual',
        comment: this.decisions[criterionId]?.comment ?? '',
      };
    this.dirty.set(true);
  }
  setComment(criterionId: string, comment: string) {
    const decision = this.decisions[criterionId];
    if (!decision) return;
    decision.comment = comment;
    this.dirty.set(true);
  }
  private key(input: object) {
    const serialized = JSON.stringify(input);
    if (serialized !== this.retryInput) {
      this.retryInput = serialized;
      this.retryKey = crypto.randomUUID();
    }
    return this.retryKey;
  }
  private parseScale() {
    return scaleSchema.safeParse(
      this.scaleText.trim()
        ? this.scaleText
            .trim()
            .split('\n')
            .map((line) => {
              const [min, ...rest] = line.trim().split(/\s+/);
              return { minPercent: Number(min), label: rest.join(' ') };
            })
        : null,
    );
  }
  submit() {
    const file = this.file;
    const scale = this.parseScale();
    if (!file) return;
    if (!scale.success) {
      this.error.set(t.invalidScale);
      return;
    }
    return this.run(async () => {
      const header = { studentName: this.studentName.trim(), examDate: this.examDate || null };
      const key = this.key({ code: this.code, header, scale: scale.data, text: this.original });
      const paper = await this.api.create(file, this.code, scale.data, header, key);
      this.setup = { ...this.setup!, locked: true, scale: scale.data };
      this.display(paper);
    });
  }
  async identify(id: string, data: PaperIdentity) {
    if (this.busy()) return false;
    await this.run(
      async () => {
        await this.api.identify(id, data);
        await this.load();
      },
      studentCopy.rosterError,
      studentCopy.rosterConflict,
    );
    return !this.error();
  }
  private async transition(p: Paper, action: string, body: object) {
    const result = await this.api.change(
      p,
      action,
      body,
      action === 'suggest' ? this.key({ id: p.id, edit: p.edit }) : undefined,
    );
    this.display('answers' in result ? result : await this.api.get(p.id));
  }
  action(action: string, body: object = {}) {
    const p = this.paper!;
    return this.run(async () => {
      if (action === 'delete') {
        await this.api.remove(p);
        await this.load();
        return;
      }
      await this.transition(p, action, body);
    });
  }
  saveReview() {
    return this.action('review', { decisions: Object.values(this.decisions), feedback: this.feedback });
  }
  suggestion(id: string) {
    return this.paper?.suggestions.find((a) => a.criterionId === id);
  }
  acceptGrade() {
    for (const suggestion of this.paper!.suggestions) {
      if (suggestion.points !== null && !this.decisions[suggestion.criterionId]) {
        this.decide(suggestion.criterionId, suggestion.points, true);
      }
    }
  }
  get canAcceptMore() {
    return this.paper?.suggestions.some((a) => a.points !== null && !this.decisions[a.criterionId]);
  }
  get remaining() {
    return this.setup!.questions.flatMap((q) => q.criteria).filter((c) => !this.decisions[c.id]).length;
  }
  nextOpen() {
    const i = this.setup!.questions.findIndex((q) => q.criteria.some((c) => !this.decisions[c.id]));
    if (i >= 0) this.index = i;
  }
}
