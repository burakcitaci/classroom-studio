import { z } from 'zod';

export const curriculumCitationSchema = z.strictObject({ sourceId: z.uuid(), chunkId: z.uuid() });
const afbGuidanceSchema = z.strictObject({
  description: z.string().trim().max(400),
  operators: z.array(z.string().trim().min(1).max(80)).max(12),
  percentage: z.number().int().min(0).max(100).nullable(),
  citations: z.array(curriculumCitationSchema).max(20),
});
export const curriculumSchema = z.strictObject({
  url: z.union([z.literal(''), z.url().max(500).refine((value) => /^https?:\/\//i.test(value))]),
  urlCitations: z.array(curriculumCitationSchema).max(20),
  areas: z.strictObject({ I: afbGuidanceSchema, II: afbGuidanceSchema, III: afbGuidanceSchema }),
  materialRequirements: z.string().trim().max(800),
  requirementsCitations: z.array(curriculumCitationSchema).max(20),
});
export type Curriculum = z.infer<typeof curriculumSchema>;
export type CurriculumCitation = z.infer<typeof curriculumCitationSchema>;
const emptyArea = (): Curriculum['areas']['I'] => ({ description: '', operators: [], percentage: null, citations: [] });
export const emptyCurriculum = (): Curriculum => ({
  url: '', urlCitations: [], materialRequirements: '', requirementsCitations: [],
  areas: { I: emptyArea(), II: emptyArea(), III: emptyArea() },
});

export const documentTypeInputSchema = z.strictObject({
  title: z.string().trim().min(1).max(100),
  guidance: z.string().trim().min(1).max(2500),
  audience: z.enum(['student', 'teacher']).default('student'),
  curriculum: curriculumSchema.optional(),
});
export const documentTypeGuidanceRequestSchema = z.strictObject({
  sourceId: z.uuid(),
  title: z.string().trim().min(1).max(100),
  currentGuidance: z.string().trim().max(2500).default(''),
  model: z.string().trim().min(1).max(240).optional(),
});
export const documentTypeGuidanceResponseSchema = z.strictObject({
  guidance: z.string().trim().min(1).max(2500),
});
export const documentTypeSnapshotSchema = documentTypeInputSchema.extend({
  id: z.uuid(),
  edit: z.number().int().nonnegative(),
});
export type DocumentTypeInput = z.infer<typeof documentTypeInputSchema>;
export type DocumentTypeGuidanceRequest = z.infer<typeof documentTypeGuidanceRequestSchema>;
export type DocumentTypeGuidanceResponse = z.infer<typeof documentTypeGuidanceResponseSchema>;
export type DocumentTypeSnapshot = z.infer<typeof documentTypeSnapshotSchema>;
export interface DocumentType extends DocumentTypeSnapshot {
  archived: boolean;
  updated: string;
}
export function documentKind(brief: { kind: string; documentType?: DocumentTypeSnapshot }): string {
  return brief.documentType?.title ?? brief.kind;
}
