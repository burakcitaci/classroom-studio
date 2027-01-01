import { z } from 'zod';
import { questionBodySchema, rubricRowSchema } from '../../../../../libs/contracts/src/index';

const modelQuestion = questionBodySchema.extend({
  citations: z.array(z.number().int().positive()).max(8),
  rubricRows: z.array(rubricRowSchema.extend({ citation: z.number().int().positive().optional() })).max(12).optional(),
});
export const replacementQuestionSchema = modelQuestion.omit({ points: true });
export const replacementScoringQuestionSchema = replacementQuestionSchema.extend({
  rubricRows: replacementQuestionSchema.shape.rubricRows.unwrap().min(1),
});
export const modelAssessmentSchema = z.strictObject({
  title: z.string().trim().min(1).max(180),
  instructions: z.string().max(2500),
  sections: z
    .array(
      z.strictObject({
        title: z.string().trim().min(1).max(140),
        instructions: z.string().max(1500),
        questions: z.array(modelQuestion).min(1).max(30),
      }),
    )
    .min(1)
    .max(8),
  teacherNotes: z.string().max(3500),
  warnings: z.array(z.string().trim().min(1).max(500)).max(12),
});
export type ModelAssessment = z.infer<typeof modelAssessmentSchema>;
export type ModelQuestion = z.infer<typeof modelQuestion>;
