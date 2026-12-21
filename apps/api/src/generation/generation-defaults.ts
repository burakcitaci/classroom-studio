import type { Generation } from '../../../../libs/contracts/src/index';
import { assessmentRequirements } from './assessment/assessment-requirements';

export const PROMPT_VERSION = 'assessment-v9';
export const defaultSampling = { temperature: 0.2, seed: 42, numPredict: 5500 };
export function generationParameters(settings: Generation) {
  return {
    ...defaultSampling,
    numPredict: settings.adaptation
      ? 7000
      : !settings.questionId && assessmentRequirements(settings.brief)
        ? 10000
        : defaultSampling.numPredict,
  };
}
