import { documentTypeGuidanceResponseSchema } from '../../../../libs/contracts/src/index';
import type { DocumentTypeGuidanceModel, DocumentTypeGuidancePassage } from '../document-types/document-type-guidance';

export class DemoDocumentTypeGuidanceModel implements DocumentTypeGuidanceModel {
  readonly defaultModel = 'demo';
  async generate(title: string, passages: readonly DocumentTypeGuidancePassage[], currentGuidance: string) {
    const sourceText = passages.slice(0, 5).map(({ text }) => text).join(' ').toLocaleLowerCase();
    const german = /\b(der|die|das|und|mit|für|auf|ist|werden)\b|[äöüß]/i.test(sourceText);
    const suggestion = german
      ? `Erstelle ein Dokument vom Typ „${title}“ mit klaren Arbeitsaufträgen und transparenten Erfolgskriterien. Nutze das ausgewählte Material nur für Anforderungen an Aufbau und Verfahren; übernimm keine themenspezifischen Inhalte als Vorgaben.`
      : `Create a ${title} document with clear tasks and success criteria. Use the selected source only for reusable structure and process requirements, not topic-specific content.`;
    const guidance = currentGuidance && currentGuidance.length + suggestion.length + 1 <= 2500
      ? currentGuidance + '\n' + suggestion
      : currentGuidance || suggestion;
    return documentTypeGuidanceResponseSchema.parse({ guidance }).guidance;
  }
}
