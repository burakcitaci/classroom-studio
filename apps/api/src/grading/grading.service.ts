import { createHash } from 'node:crypto';
import type {
  NewPaper,
  PaperReview,
  Paper,
  GradingSetup,
  GradingQuestion,
  Suggestion,
  MappedAnswer,
  Decision,
} from '../../../../libs/contracts/src';
import { ApplicationError } from '../application-error';
import type { GradingStore, Scope, RecordData } from './grading-store';
import { rubric, score, requireValid, mapAnswers, validateReview } from './policy';
export interface Grader {
  mode: GradingSetup['mode'];
  model: string;
  suggest(question: GradingQuestion, text: string, language: string, model: string): Promise<Suggestion[] | null>;
}
export type Change = { edit: number } & (
  | { type: 'review'; decisions: Decision[]; feedback: string }
  | { type: 'suggest'; key: string }
  | { type: 'manual' | 'finalize' | 'delete' }
);
function empty(): PaperReview {
  return { suggestions: [], decisions: [], feedback: '', issues: [], run: null };
}
function conflict() {
  throw new ApplicationError('conflict', 'Refresh the paper before continuing.');
}
function checkMapping(questions: GradingQuestion[], answers: MappedAnswer[]) {
  const ids = new Set(questions.map((q) => q.questionId));
  for (const a of answers) requireValid(ids.delete(a.questionId));
}
export class GradingService {
  private reading = false;
  constructor(
    private db: GradingStore,
    private grader: Grader,
    private extract: (bytes: Buffer, extension: string) => Promise<string>,
  ) {}
  async setup(s: Scope): Promise<GradingSetup> {
    const result = rubric(await this.db.revision(s));
    const scale = await this.db.profile(s);
    return { ...result, locked: scale !== undefined, scale: scale ?? null, mode: this.grader.mode };
  }
  async preview(s: Scope, file?: { buffer: Buffer; originalname: string }) {
    const revision = await this.db.revision(s);
    const setup = rubric(revision);
    const ext = file?.originalname.toLowerCase().match(/\.(pdf|docx|txt)$/)?.[0];
    requireValid(!setup.issues.length && ext && file?.buffer.length);
    if (this.reading) throw new ApplicationError('unavailable', 'Another paper is being read.');
    this.reading = true;
    try {
      const extractedText = await this.extract(file.buffer, ext);
      return { extractedText, candidates: mapAnswers(extractedText, setup.questions, revision.draft) };
    } catch {
      throw new ApplicationError('invalid', 'Upload readable typed text. Scans require OCR.');
    } finally {
      this.reading = false;
    }
  }
  list(s: Scope) {
    return this.db.list(s);
  }
  async detail(s: Scope, id: string): Promise<Paper> {
    const { questions, scale } = await this.setup(s);
    const rows = questions.flatMap((q) => q.criteria);
    const r = await this.db.read(s, id);
    const { paperCode, state, edit, progress, updated, finalScore, finalized, answers, extractedText, review } = r;
    return {
      id,
      paperCode,
      state,
      edit,
      progress,
      updated,
      finalScore,
      finalized,
      answers,
      extractedText,
      ...review,
      suggestedScore: score(
        rows,
        review.suggestions.filter((a) => a.points !== null),
        scale,
      ),
      teacherScore: validateReview(rows, review, scale),
    };
  }
  async create(
    s: Scope,
    key: string,
    fields: Pick<NewPaper, 'paperCode' | 'scale'>,
    file?: { buffer: Buffer; originalname: string },
  ) {
    // Derive the immutable answers from the uploaded file, never from browser form fields.
    const { extractedText, candidates } = await this.preview(s, file);
    const input: NewPaper = { ...fields, extractedText, answers: candidates };
    return this.db.transaction(async () => {
      const { questions, issues } = rubric(await this.db.revision(s, true));
      requireValid(!issues.length);
      checkMapping(questions, input.answers);
      const id = await this.db.create(
        s,
        key,
        createHash('sha256').update(JSON.stringify(input)).digest('hex'),
        input,
        empty(),
      );
      return this.detail(s, id);
    });
  }
  change(s: Scope, id: string, c: Change) {
    return this.db.transaction(async () => {
      if (c.type === 'delete') await this.db.revision(s, true);
      const r = await this.db.read(s, id, true);
      if (c.type === 'suggest' && c.key === r.runKey) {
        if (c.edit !== r.base) conflict();
        return this.detail(s, id);
      }
      if (r.edit !== c.edit || ['queued', 'grading'].includes(r.state)) conflict();
      if (c.type === 'delete') return this.db.remove(s, id);
      const { questions, scale, issues } = await this.setup(s);
      requireValid(!issues.length);
      const rows = questions.flatMap((q) => q.criteria);
      switch (c.type) {
        case 'manual':
        case 'suggest':
          if (r.state !== 'mapping' && r.state !== 'failed') conflict();
          checkMapping(questions, r.answers);
          if (c.type === 'manual') r.state = 'review';
          else if (c.type === 'suggest') {
            r.state = 'queued';
            r.runKey = c.key;
            r.base = c.edit;
            r.review = empty();
          }
          break;
        case 'review':
          if (r.state !== 'review') conflict();
          r.review.decisions = c.decisions;
          r.review.feedback = c.feedback;
          validateReview(rows, r.review, scale);
          break;
        case 'finalize':
          if (r.state !== 'review') conflict();
          checkMapping(questions, r.answers);
          r.finalScore = validateReview(rows, r.review, scale);
          requireValid(r.finalScore);
          r.finalized = new Date().toISOString();
          r.state = 'finalized';
      }
      if (!(await this.db.save(r))) conflict();
      return this.detail(s, id);
    });
  }
  private stopped = false;
  stop() {
    this.stopped = true;
  }
  async processNext() {
    // A single serial queue owns this workspace. Reconcile interrupted writes before claiming again.
    await this.db.recover();
    if (this.stopped) return false;
    const s = await this.db.claim();
    if (!s) return false;
    const r: RecordData = await this.db.read(s, s.id);
    if (r.claim !== s.claim) return true;
    const revision = await this.db.revision(s);
    const { questions, issues } = rubric(revision);
    const model = this.grader.mode === 'demo' ? 'demo' : (revision.settings.generationModel ?? this.grader.model);
    const run = { mode: this.grader.mode, model, promptVersion: 'grading-1' };
    r.review.run = run;
    try {
      requireValid(!issues.length);
      for (const q of questions) {
        if (this.stopped) return false;
        const a = r.answers.find((a) => a.questionId === q.questionId);
        const suggestions: Suggestion[] | null = !a
          ? null
          : a.kind === 'blank'
            ? q.criteria.map((c) => ({ criterionId: c.id, points: 0, quote: null, reason: '', source: 'blank' }))
            : await this.grader.suggest(q, a.text, revision.settings.brief.language, model);
        if (suggestions) r.review.suggestions.push(...suggestions);
        else r.review.issues.push(q.number);
        if (!(await this.db.save(r))) return true;
        r.edit++;
      }
      r.state = 'review';
      r.review.run = { ...run, completed: new Date().toISOString() };
    } catch {
      r.state = 'failed';
    }
    await this.db.save(r);
    return true;
  }
}
