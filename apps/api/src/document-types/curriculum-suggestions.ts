import { emptyCurriculum, type Curriculum, type CurriculumCitation } from '../../../../libs/contracts/src/index';

export interface CurriculumChunk {
  id: string;
  sourceId: string;
  ordinal: number;
  text: string;
}

const levels = ['I', 'II', 'III'] as const;
const cited = (chunk: CurriculumChunk): CurriculumCitation[] => [{ sourceId: chunk.sourceId, chunkId: chunk.id }];

// Suggestions contain only text found in selected chunks. The teacher reviews them before saving.
export function suggestCurriculum(chunks: CurriculumChunk[]): Curriculum {
  const result = emptyCurriculum();
  for (const chunk of chunks) {
    const lines = chunk.text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    for (const line of lines) {
      const url = /https?:\/\/[^\s<>()]+/i.exec(line)?.[0]?.replace(/[.,;]+$/, '');
      if (url && !result.url) {
        result.url = url;
        result.urlCitations = cited(chunk);
      }
      const material = /^(?:material(?:ien|anforderungen)?|quellenmaterial)\s*[:–-]\s*(.+)$/i.exec(line);
      if (material && !result.materialRequirements) {
        result.materialRequirements = material[1].slice(0, 800);
        result.requirementsCitations = cited(chunk);
      }
      for (const level of levels) {
        const area = result.areas[level];
        const match = new RegExp('\\bAFB\\s*' + level + '\\b\\s*[:–-]?\\s*(.*)', 'i').exec(line);
        if (!match) continue;
        const percentage = /\b(\d{1,3})\s*%/.exec(match[1]);
        const operators = /\bOperator(?:en)?\s*[:–-]\s*([^.;]+)/i.exec(match[1]);
        const description = match[1].replace(/\b\d{1,3}\s*%/, '').replace(/\bOperator(?:en)?\s*[:–-].*$/i, '').trim();
        if (!area.description && description) area.description = description.slice(0, 400);
        if (area.percentage === null && percentage && Number(percentage[1]) <= 100) area.percentage = Number(percentage[1]);
        if (!area.operators.length && operators) area.operators = operators[1].split(/[,/]/).map((item) => item.trim()).filter(Boolean).slice(0, 12);
        if (area.description || area.percentage !== null || area.operators.length) area.citations = cited(chunk);
      }
    }
  }
  return result;
}
