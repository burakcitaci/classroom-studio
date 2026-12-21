import type {
  Assessment,
  Evidence,
  Generation,
  Job,
  Question,
  ReviewFinding,
} from '../../../../libs/contracts/src/index';
import type { ModelAssessment } from './assessment/assessment-output-schema';

export type FactPassage = Pick<Evidence, 'sourceId' | 'name' | 'ordinal' | 'text'>;
export interface Generator {
  model: string;
  listModels?(): Promise<string[]>;
  extractFacts?(
    settings: Generation,
    passages: FactPassage[],
  ): Promise<{ evidence: Evidence[]; usage?: Job['usage']; warnings?: string[] }>;
  generate(context: GenerationContext): Promise<{ output: unknown; usage?: Job['usage']; warnings?: string[] }>;
  reviewSources?(
    model: string,
    context: GenerationContext,
    draft: ModelAssessment,
  ): Promise<{ output: unknown; usage?: Job['usage'] }>;
  revise?(
    context: GenerationContext,
    draft: ModelAssessment,
    findings: ReviewFinding[],
  ): Promise<{ output: unknown; usage?: Job['usage']; warnings?: string[] }>;
}
export interface GenerationContext {
  settings: Generation;
  evidence: Evidence[];
  format: Evidence[];
  existing?: Question;
  adaptationOriginal?: Assessment;
  referenceText?: string[];
}
