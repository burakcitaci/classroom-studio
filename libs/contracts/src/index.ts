import { z } from 'zod';
import { additiveRubricPoints } from './scoring-guidance';
import { briefSchema, warningLengthLimit, type Brief } from './brief';
import type { DocumentContext } from './document-summary';
import { roles, sourceLimit, type Source } from './sources';

export * from './brief';
export * from './classrooms';
export * from './audit';
export * from './grading';
export * from './scoring-guidance';
export type { DocumentPage, DocumentSearch, DocumentSummary } from './document-summary';
export * from './document-types';
export * from './sources';
export * from './teacher-options';

export const modes = ['Off', 'Basic', 'Advanced', 'Graph'] as const;
export type RagMode = (typeof modes)[number];
export const uuid = z.uuid();
const text = (max: number) => z.string().trim().min(1).max(max);

export const selectionSchema = z.strictObject({ id: uuid, role: z.enum(roles) });
export const defaultInclusions = { student: true, teacher: true, alternatives: true, citations: true };
const inclusionsSchema = z.strictObject({
  student: z.boolean(),
  teacher: z.boolean(),
  alternatives: z.boolean(),
  citations: z.boolean(),
}).refine((value) => value.student || value.teacher, { message: 'Select at least one deliverable.' });

export const settingsSchema = z.strictObject({
  brief: briefSchema,
  inclusions: inclusionsSchema.optional(),
  sources: z
    .array(selectionSchema)
    .max(sourceLimit)
    .refine((rows) => new Set(rows.map((row) => row.id)).size === rows.length),
  rag: z.enum(modes),
  generationModel: text(240).optional(),
  automatic: z.boolean().default(true),
  topK: z.number().int().min(1).max(8).default(4),
  hops: z.number().int().min(1).max(2).default(1),
});
export type Settings = z.infer<typeof settingsSchema>;
export const generationSchema = settingsSchema
  .extend({
    questionId: uuid.optional(),
    taskEdit: z.enum(['wording', 'rubric', 'stem']).optional(),
    taskFinding: text(500).optional(),
    repairFinding: text(4096).optional(),
    adaptation: z.literal('simpler-wording').optional(),
    review: z.strictObject({ localModel: text(240), gemini: z.boolean() }).optional(),
  })
  .refine((value) => (!value.taskEdit || !!value.questionId) && (!value.taskFinding || value.taskEdit === 'rubric'))
  .refine((value) => !value.repairFinding || (!value.questionId && !value.taskEdit && !value.adaptation))
  .refine((value) => !value.review || !value.questionId, { message: 'Review is available for full drafts.' })
  .refine((value) => !value.adaptation || (!value.questionId && !value.review), {
    message: 'Simpler wording is a separate document preview.',
  })
  .refine((value) => value.adaptation || value.brief.brief.length > 0, { message: 'Write a short brief first.' });
export type Generation = z.infer<typeof generationSchema>;

export const evidenceSchema = z.strictObject({
  id: uuid,
  sourceId: uuid,
  name: text(240),
  ordinal: z.number().int().nonnegative(),
  text: text(1600),
  sourceQuote: text(500).optional(),
  score: z.number().optional(),
  path: z.array(text(400)).max(7).optional(),
  use: z.enum(['content', 'notes', 'format']),
});
export type Evidence = z.infer<typeof evidenceSchema>;
export const rubricRowSchema = z.strictObject({
  points: z.number().int().min(0).max(500),
  text: z.string().max(600),
  tag: z.enum(['I', 'II', 'III', 'alternative', 'misconception']).optional(),
  citation: uuid.optional(),
});
export type RubricRow = z.infer<typeof rubricRowSchema>;

export const assessmentLimits = {
  sections: 8,
  questionsPerSection: 30,
  questions: 40,
  evidence: 40,
  citations: 12,
  rubricRows: 12,
  warnings: 24,
} as const;

export const questionBodySchema = z.strictObject({
  title: text(140).optional(),
  prompt: text(2200),
  points: z.number().int().min(0).max(500),
  lines: z.number().int().min(0).max(12),
  answer: z.string().max(3500),
  rubric: z.string().max(3500),
  rubricRows: z.array(rubricRowSchema).max(assessmentLimits.rubricRows).optional(),
  citations: z
    .array(uuid)
    .max(assessmentLimits.citations)
    .refine((ids) => new Set(ids).size === ids.length),
});
export const questionSchema = questionBodySchema.extend({ id: uuid });
export type Question = z.infer<typeof questionSchema>;
export const assessmentSchema = z
  .strictObject({
    title: text(180),
    instructions: z.string().max(2500),
    sections: z
      .array(
        z.strictObject({
          id: uuid,
          title: text(140),
          instructions: z.string().max(1500),
          questions: z.array(questionSchema).max(assessmentLimits.questionsPerSection),
        }),
      )
      .min(1)
      .max(assessmentLimits.sections),
    teacherNotes: z.string().max(3500),
    evidence: z.array(evidenceSchema).max(assessmentLimits.evidence),
    warnings: z.array(text(warningLengthLimit)).max(assessmentLimits.warnings),
  })
  .superRefine((assessment, ctx) => {
    const questions = assessment.sections.flatMap((section) => section.questions);
    const ids = [...assessment.sections, ...questions].map((item) => item.id);
    const evidence = new Map(assessment.evidence.map((item) => [item.id, item.use]));
    if (questions.length > assessmentLimits.questions || new Set(ids).size !== ids.length || evidence.size !== assessment.evidence.length) {
      ctx.addIssue({ code: 'custom', message: 'Use unique IDs and at most ' + assessmentLimits.questions + ' questions.' });
    }
    if (
      questions.some((question) => [...question.citations, ...(question.rubricRows ?? []).flatMap((row) => row.citation ? [row.citation] : [])].some((id) => !evidence.has(id) || evidence.get(id) === 'format'))
    ) {
      ctx.addIssue({ code: 'custom', message: 'Question citations must link to supplied content or notes.' });
    }
  });
export type Assessment = z.infer<typeof assessmentSchema>;

export function countWordingChanges(original: Assessment, adapted: Assessment): number {
  const changed = (before: string, after?: string) =>
    before.trim().replace(/\s+/g, ' ') !== after?.trim().replace(/\s+/g, ' ');
  let count = Number(changed(original.instructions, adapted.instructions));
  original.sections.forEach((section, index) => {
    const updated = adapted.sections[index];
    count += Number(changed(section.instructions, updated?.instructions));
    section.questions.forEach((question, position) => {
      count += Number(changed(question.prompt, updated?.questions[position]?.prompt));
    });
  });
  return count;
}
export const updateSchema = z.strictObject({
  edit: z.number().int().nonnegative(),
  settings: settingsSchema,
  draft: assessmentSchema.nullable(),
});
export type Working = z.infer<typeof updateSchema>;
export interface StudioDocument extends Working {
  id: string;
  context: DocumentContext | null;
  updated: string;
  ready: boolean;
  sources: Source[];
  restoreCheckpoint?: string;
}
export interface Revision {
  id: string;
  number: number;
  versionLabel?: string;
  name?: string;
  nameEdit?: number;
  kind: 'AI' | 'Teacher' | 'Ready' | 'Restored';
  created: string;
  draft: Assessment;
  settings: Settings;
  jobId?: string;
}

export function normalizeSectionHeading(title: string): string {
  const first = /^\s*AFB\s*(III|II|I)\b/i.exec(title);
  if (!first) return title;
  const heading = title.replace(/^(?:\s*AFB\s*(?:III|II|I)\b\s*[:–—-]?\s*)+/i, '');
  return 'AFB ' + first[1].toUpperCase() + ': ' + heading;
}
export type JobStage = 'queued' | 'retrieving' | 'generating' | 'validating' | 'succeeded' | 'failed';
export const reviewOutputSchema = z.strictObject({
  findings: z
    .array(z.strictObject({ question: z.number().int().min(0).max(40), issue: text(360), suggestion: text(360) }))
    .max(6),
});
export type ReviewFinding = z.infer<typeof reviewOutputSchema>['findings'][number];
export type ReviewStep = 'checkingSources' | 'askingGemini' | 'revising';
export interface ReviewPass {
  role: 'local' | 'gemini';
  model: string;
  status: 'completed' | 'unavailable' | 'noEvidence';
  findings: ReviewFinding[];
  duration: number;
  usage?: Job['usage'];
}
export interface GenerationReview {
  geminiModel?: string;
  passes: ReviewPass[];
  revision?: 'applied' | 'keptOriginal';
}
export interface ModelRequest {
  name: string;
  body: {
    model: string;
    stream: boolean;
    think: boolean;
    format: unknown;
    messages: { role: string; content: string }[];
    options: Record<string, number>;
  };
}
export interface Job {
  id: string;
  stage: JobStage;
  created: string;
  duration?: number;
  model: string;
  promptVersion: string;
  parameters: { temperature: number; seed: number; numPredict: number };
  settings: Generation;
  sources: Pick<Source, 'id' | 'name' | 'type'>[];
  evidence: Evidence[];
  retrievalQuery?: string;
  modelRequests?: ModelRequest[];
  warnings: string[];
  error?: string;
  repairable?: boolean;
  usage?: { input?: number; output?: number };
  versionId?: string;
  preview?: Question;
  taskBase?: Question;
  adaptationPreview?: { original: Assessment; draft: Assessment; settings: Settings; baseEdit: number };
  adaptedDocumentId?: string;
  review?: GenerationReview;
  reviewStep?: ReviewStep;
}
export interface JobSummary
  extends Pick<Job, 'id' | 'stage' | 'created' | 'model' | 'error' | 'repairable' | 'versionId' | 'reviewStep'> {
  settings: Pick<Generation, 'questionId' | 'rag' | 'review' | 'adaptation' | 'taskEdit'>;
  hasPreview: boolean;
}

export function canRepairDraft(job: Pick<JobSummary, 'stage' | 'settings' | 'error' | 'repairable'>) {
  if (job.stage !== 'failed' || job.settings.questionId || job.settings.adaptation) return false;
  // Older runs saved validation messages before the repair flag was added.
  return job.repairable ?? /Missing substantive tasks for AFB |The generated points did not add up to /.test(job.error ?? '');
}

export function summarizeJob(job: Job): JobSummary {
  return {
    id: job.id,
    stage: job.stage,
    created: job.created,
    model: job.model,
    error: job.error,
    repairable: canRepairDraft(job),
    versionId: job.versionId,
    reviewStep: job.reviewStep,
    settings: {
      questionId: job.settings.questionId,
      taskEdit: job.settings.taskEdit,
      rag: job.settings.rag,
      review: job.settings.review,
      adaptation: job.settings.adaptation,
    },
    hasPreview: Boolean(job.preview || job.adaptationPreview),
  };
}

export interface DocumentActivity {
  submissions?: { revisionId: string; waiting: number }[];
  edit: number;
  sources: Pick<Source, 'id' | 'status' | 'error' | 'retryable' | 'archived'>[];
  jobs: JobSummary[];
}

export const isActive = (job: Pick<Job, 'stage'>) => job.stage !== 'succeeded' && job.stage !== 'failed';
export const totalPoints = (draft: Assessment) =>
  draft.sections.flatMap((section) => section.questions).reduce((sum, question) => sum + question.points, 0);

export type ReadinessIssue =
  | { code: 'noQuestions' }
  | { code: 'pointsMismatch'; actual: number; expected: number }
  | { code: 'missingAnswer' | 'missingScoring' | 'rubricPointsMismatch'; questionId: string; question: number };

export function readinessIssues(draft: Assessment, brief: Brief, teacherKey = true): ReadinessIssue[] {
  const questions = draft.sections.flatMap((section) => section.questions);
  if (!questions.length) return [{ code: 'noQuestions' }];
  const issues: ReadinessIssue[] = [];
  const actual = totalPoints(draft);
  if (brief.totalPoints != null && actual !== brief.totalPoints) {
    issues.push({ code: 'pointsMismatch', actual, expected: brief.totalPoints });
  }
  questions.forEach((question, index) => {
    if (teacherKey && (brief.documentType?.audience === 'teacher' || question.points > 0)) {
      const location = { questionId: question.id, question: index + 1 };
      const awarded = additiveRubricPoints(question.rubric);
      if ((question.rubricRows?.length && question.rubricRows.reduce((sum, row) => sum + row.points, 0) !== question.points) ||
          (awarded !== undefined && awarded !== question.points)) {
        issues.push({ code: 'rubricPointsMismatch', ...location });
      }
      if (!question.answer.trim()) issues.push({ code: 'missingAnswer', ...location });
      if (question.points > 0 && !(question.rubricRows?.length ? question.rubricRows.some((row) => row.text.trim()) : question.rubric.trim())) issues.push({ code: 'missingScoring', ...location });
    }
  });
  return issues;
}

export function initialSettings(kind: Brief['kind'] = 'Exam'): Settings {
  return {
    brief: {
      kind,
      brief: '',
      subject: '',
      grade: '',
      topics: '',
      language: 'en',
      duration: null,
      difficulty: 'Mixed',
      mix: '',
      totalPoints: null,
    },
    sources: [],
    rag: 'Off',
    automatic: true,
    topK: 4,
    hops: 1,
  };
}
