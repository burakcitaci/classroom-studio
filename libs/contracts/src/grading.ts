import { z } from 'zod';
const line = (n: number) =>
  z
    .string()
    .trim()
    .min(1)
    .max(n)
    .refine((t) => !t.includes('\0'));
const edit = z.number().int().nonnegative();
export const scaleSchema = z
  .array(z.strictObject({ minPercent: edit.max(100), label: line(24) }))
  .min(2)
  .max(20)
  .refine(
    (rows) =>
      rows.at(-1)?.minPercent === 0 &&
      rows.every((r, i) => !i || rows[i - 1].minPercent > r.minPercent) &&
      new Set(rows.map((r) => r.label.toLowerCase())).size === rows.length,
  )
  .nullable();
const answers = z
  .array(
    z.discriminatedUnion('kind', [
      z.strictObject({ questionId: z.uuid(), kind: z.literal('text'), text: line(64000) }),
      z.strictObject({ questionId: z.uuid(), kind: z.literal('blank') }),
    ]),
  )
  .max(40)
  .refine((rows) => rows.reduce((n, r) => n + (r.kind === 'text' ? r.text.length : 0), 0) <= 64000);
export const studentSchema = z.strictObject({ name: line(120) });
export const paperHeaderSchema = z.strictObject({
  studentName: z
    .string()
    .trim()
    .max(120)
    .regex(/^[^\r\n\0]*$/),
  examDate: z.iso.date().nullable(),
});
export const paperIdentitySchema = paperHeaderSchema.extend({
  edit,
  link: z.discriminatedUnion('action', [
    z.strictObject({ action: z.literal('clear') }),
    z.strictObject({ action: z.literal('add'), classId: z.uuid() }),
    z.strictObject({ action: z.literal('link'), classId: z.uuid(), studentId: z.uuid() }),
  ]),
});
export type PaperHeader = z.infer<typeof paperHeaderSchema>;
export type PaperIdentity = z.infer<typeof paperIdentitySchema>;
export interface Student {
  id: string;
  name: string;
  paperCount: number;
  lastExamDate: string | null;
}

export const createPaperSchema = z.strictObject({
  paperCode: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9_-]{1,32}$/),
  scale: scaleSchema,
  header: paperHeaderSchema.optional(),
  extractedText: line(64000),
  answers,
});
export const reviewSchema = z.strictObject({
  edit,
  feedback: z.string().max(2000),
  decisions: z
    .array(
      z.strictObject({
        criterionId: line(64),
        points: edit.max(500),
        action: z.enum(['manual', 'accept']),
        comment: z.string().trim().max(500).default(''),
      }),
    )
    .max(480),
});
export type NewPaper = z.infer<typeof createPaperSchema>;
export type MappedAnswer = NewPaper['answers'][number];
export type Decision = z.infer<typeof reviewSchema>['decisions'][number];
export interface Criterion {
  id: string;
  text: string;
  maxPoints: number;
  tag?: string;
}
export interface GradingQuestion {
  questionId: string;
  number: number;
  prompt: string;
  answerKey: string;
  criteria: Criterion[];
  guidance: string[];
  instructions: string;
}
export interface GradingSetup {
  questions: GradingQuestion[];
  issues: number[];
  scale: NewPaper['scale'];
  locked: boolean;
  mode: 'demo' | 'ollama';
}
export interface Suggestion {
  criterionId: string;
  points: number | null;
  reason: string;
  quote: string | null;
  source: 'demo' | 'ollama' | 'blank';
}
export interface Score {
  earned: number;
  possible: number;
  percent: number;
  label: string | null;
}

export function gradeFromPoints(earned: number, possible: number, scale: NewPaper['scale']): Score {
  return {
    earned,
    possible,
    percent: Math.round((earned * 1000) / possible) / 10,
    label: scale?.find((r) => earned * 100 >= r.minPercent * possible)?.label ?? null,
  };
}

export interface PaperSummary extends PaperHeader {
  studentId: string | null;
  linkedName: string | null;
  linkedClassId: string | null;
  id: string;
  paperCode: string;
  state: 'mapping' | 'grading' | 'failed' | 'review' | 'finalized';
  edit: number;
  finalScore: Score | null;
  finalized: string | null;
  updated: string;
  progress: number;
}
export interface SubmissionScores {
  suggestedScore: Score | null;
  aiSubtotal?: Pick<Score, 'earned' | 'possible'>;
  teacherScore: Score | null;
}
export type SubmissionRow = PaperSummary & SubmissionScores;
export interface PaperReview {
  suggestions: Suggestion[];
  decisions: Decision[];
  feedback: string;
  issues: number[];
  run: { mode: GradingSetup['mode']; model: string; promptVersion: string; completed?: string } | null;
}
export type Paper = PaperSummary & SubmissionScores & PaperReview & Pick<NewPaper, 'answers' | 'extractedText'>;
