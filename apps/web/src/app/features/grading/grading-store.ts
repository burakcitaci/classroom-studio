import { inject, Injectable, signal, DestroyRef } from '@angular/core';
import {
  type Paper,
  type PaperSummary,
  type GradingSetup,
  type Decision,
  scaleSchema,
} from '../../../../../../libs/contracts/src';
import { GradingApi } from './grading-api';
import { ApiError } from '../../core/studio-api';
import { gradingCopy as t } from './grading-copy';
@Injectable()
export class GradingStore {
  private api = inject(GradingApi);
  private destroy = inject(DestroyRef);
  private timer?: ReturnType<typeof setTimeout>;
  private retryKey = '';
  private retryInput = '';
  busy = signal(false);
  error = signal('');
  dirty = signal(false);
  setup?: GradingSetup;
  papers: PaperSummary[] = [];
  paper?: Paper;
  conflict?: Paper;
  original = '';
  code = '';
  scaleText = '';
  index = 0;
  feedback = '';
  answers: Record<string, string> = {};
  private file?: File;
  decisions: Record<string, Decision> = {};
  constructor() {
    this.destroy.onDestroy(() => clearTimeout(this.timer));
  }
  init(doc: string, version: string) {
    this.api.bind(doc, version);
    this.refresh();
  }
  get active() {
    return this.paper?.state === 'queued' || this.paper?.state === 'grading';
  }
  private async run(work: () => Promise<void>, message = t.error) {
    if (this.busy()) return;
    clearTimeout(this.timer);
    this.busy.set(true);
    this.error.set('');
    this.conflict = undefined;
    try {
      await work();
    } catch (e) {
      this.error.set(e instanceof ApiError && e.status === 409 ? t.conflict : message);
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
      if (this.active && !this.destroy.destroyed && !this.error())
        this.timer = setTimeout(() => this.open(this.paper!.id), 2000);
    }
  }
  private async load() {
    const [setup, list] = await Promise.all([this.api.setup(), this.api.list()]);
    this.setup = setup;
    this.papers = list;
    this.scaleText = setup.scale?.map((b) => b.minPercent + ' ' + b.label).join('\n') ?? '';
    this.paper = undefined;
    this.original = '';
    this.answers = {};
    this.decisions = {};
    this.file = undefined;
    this.feedback = '';
    this.retryInput = '';
    this.dirty.set(false);
  }
  refresh() {
    return this.run(() => this.load());
  }
  private display(p: Paper) {
    this.paper = p;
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
    if (!this.parseScale().success) {
      this.error.set(t.invalidScale);
      return;
    }
    return this.run(async () => {
      const result = await this.api.preview(file);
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
  grade(action: 'suggest' | 'manual') {
    const file = this.file;
    const scale = this.parseScale();
    if (!file || !scale.success) return;
    return this.run(async () => {
      const key = this.key({ code: this.code, scale: scale.data, text: this.original });
      const paper = await this.api.create(file, this.code, scale.data, key);
      this.display(paper);
      if (paper.state === 'mapping') await this.transition(paper, action, {});
    });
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
  get remaining() {
    return this.setup!.questions.flatMap((q) => q.criteria).filter((c) => !this.decisions[c.id]).length;
  }
  nextOpen() {
    const i = this.setup!.questions.findIndex((q) => q.criteria.some((c) => !this.decisions[c.id]));
    if (i >= 0) this.index = i;
  }
}
