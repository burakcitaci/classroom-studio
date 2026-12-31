export interface DocumentTypeGuidancePassage {
  ordinal: number;
  text: string;
}

export interface DocumentTypeGuidanceModel {
  generate(title: string, passages: readonly DocumentTypeGuidancePassage[]): Promise<string>;
}
