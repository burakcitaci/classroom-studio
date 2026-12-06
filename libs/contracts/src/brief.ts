import { z } from 'zod';
import { documentTypeSnapshotSchema } from './document-types';

export const kinds = ['Exam', 'Quiz', 'Worksheet', 'Practice Test', 'Custom'] as const;
export const topicTextLimit = 3500;
const optionalText = (max: number) => z.string().trim().max(max).default('');

export const briefSchema = z.strictObject({
  kind: z.enum(kinds),
  documentType: documentTypeSnapshotSchema.optional(),
  brief: z.string().trim().max(3500),
  subject: optionalText(120),
  grade: optionalText(80),
  topics: optionalText(topicTextLimit),
  language: z.enum(['en', 'de']).default('en'),
  duration: z.number().int().min(1).max(480).nullable().default(null),
  difficulty: z.enum(['Mixed', 'Introductory', 'Standard', 'Challenging']).default('Mixed'),
  mix: optionalText(350),
  totalPoints: z.number().int().min(1).max(500).nullable().default(null),
});
export type Brief = z.infer<typeof briefSchema>;
