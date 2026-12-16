import type { Brief } from '../../../../libs/contracts/src/index';
import { ProviderError } from '../application-error';
import type { StudioConfig } from '../config/studio-config';
import type { ModelAssessment } from '../generation/assessment/assessment-output-schema';
import type { CloudReview } from '../generation/generation.service';
import type { StudioGemini } from '../studio-models';
import { canReviewWithGemini, reviewWithGemini } from './gemini-client';

export class ConfiguredGemini implements CloudReview, StudioGemini {
  constructor(private readonly config: StudioConfig) {}

  model() {
    return this.config.geminiKey ? this.config.geminiModel : undefined;
  }

  async connect(key: string, model: string) {
    if (!(await canReviewWithGemini(key, model))) return false;
    this.config.geminiKey = key;
    this.config.geminiModel = model;
    return true;
  }

  review(model: string, brief: Brief, draft: ModelAssessment) {
    if (!this.config.geminiKey || this.config.geminiModel !== model) {
      throw new ProviderError('Gemini review is unavailable.');
    }
    return reviewWithGemini(this.config.geminiKey, model, brief, draft);
  }
}
