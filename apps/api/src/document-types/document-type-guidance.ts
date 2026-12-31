export interface DocumentTypeGuidancePassage {
  ordinal: number;
  text: string;
}

export interface DocumentTypeGuidanceModel {
  generate(
    title: string,
    passages: readonly DocumentTypeGuidancePassage[],
    currentGuidance: string,
    signal?: AbortSignal,
    model?: string,
  ): Promise<string>;
}

export function plainGuidance(text: string) {
  return text.replace(/\*\*/g, '').trim();
}
