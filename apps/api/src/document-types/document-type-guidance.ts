import type { ModelRequest } from '../../../../libs/contracts/src/index';

export interface DocumentTypeGuidancePassage {
  ordinal: number;
  text: string;
}

export interface DocumentTypeGuidanceModel {
  readonly defaultModel: string;
  generate(
    title: string,
    passages: readonly DocumentTypeGuidancePassage[],
    currentGuidance: string,
    signal?: AbortSignal,
    model?: string,
    seed?: number,
    onUsage?: (usage: { input?: number; output?: number }) => void,
    onRequest?: (request: ModelRequest) => Promise<void>,
  ): Promise<string>;
}

export function plainGuidance(text: string) {
  return text.replace(/\*\*/g, '').trim();
}
