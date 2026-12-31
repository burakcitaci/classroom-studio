import { documentTypeGuidanceResponseSchema } from '../../../../libs/contracts/src/index';
import type { DocumentTypeGuidanceModel, DocumentTypeGuidancePassage } from '../document-types/document-type-guidance';

export class DemoDocumentTypeGuidanceModel implements DocumentTypeGuidanceModel {
  async generate(title: string, passages: readonly DocumentTypeGuidancePassage[]) {
    const sourceText = passages.slice(0, 5).map(({ text }) => text).join(' ').toLocaleLowerCase();
    const german = /\b(der|die|das|und|mit|für|auf|ist|werden)\b|[äöüß]/i.test(sourceText);
    const guidance = german
      ? `Erstelle ein Dokument vom Typ „${title}“ auf Grundlage der ausgewählten Quelle. Orientiere Fachinhalte und Anforderungen an der Quelle, formuliere klare Arbeitsaufträge und transparente Erfolgskriterien und erfinde keine Vorgaben.`
      : `Create a ${title} document based on the selected source. Align its subject matter and requirements with the source, write clear tasks and success criteria, and do not invent requirements.`;
    return documentTypeGuidanceResponseSchema.parse({ guidance }).guidance;
  }
}
