import { z } from 'zod';
import { documentTypeSnapshotSchema } from './document-types';

export const kinds = ['Exam', 'Quiz', 'Worksheet', 'Practice Test', 'Custom'] as const;
export const topicTextLimit = 3500;
const optionalText = (max: number) => z.string().trim().max(max).default('');

export const briefSchema = z.strictObject({
  kind: z.enum(kinds),
  documentType: documentTypeSnapshotSchema.optional(),
  brief: z.string().trim().max(3500),
  subject: optionalText(120),
  grade: optionalText(80),
  topics: optionalText(topicTextLimit),
  language: z.enum(['en', 'de']).default('en'),
  duration: z.number().int().min(1).max(480).nullable().default(null),
  difficulty: z.enum(['Mixed', 'Introductory', 'Standard', 'Challenging']).default('Mixed'),
  mix: optionalText(350),
  totalPoints: z.number().int().min(1).max(500).nullable().default(null),
});
export type Brief = z.infer<typeof briefSchema>;

export const abiturTaskExample = [
  'Teilaufgabe 1: Lokalisierung und Beschreibung der sozialräumlichen Entwicklung Berlin-Neukölln anhand M1 (AFB I, 20 Pkt).',
  'Teilaufgabe 2: Ursachen und Phasen des Gentrifizierungsprozesses mithilfe M2 und M3 analysieren (AFB II, 35 Pkt).',
  'Teilaufgabe 3: Wirksamkeit kommunaler Gegenmaßnahmen (Milieuschutzsatzung) erörtern (AFB III, 25 Pkt).',
].join('\n');

export function isExamPlan(brief: Brief) {
  const { kind, documentType } = brief;
  return documentType
    ? documentType.audience === 'student' && /\b(?:exam|abitur|klausur|prüfung)/i.test(documentType.title)
    : kind === 'Exam' || kind === 'Practice Test';
}

export function isLegacyGradingPrompt(text: string) {
  return /eingereichte\s+schülerantwort/i.test(text) && (/abiturprüfer|gymnasiallehrer|eingabedaten/i.test(text));
}


export const warningLengthLimit = 500;
const taskReference = /\b((?:Q|question|task|aufgabe|teilaufgabe|frage)\s*#?)(\d+)\b/i;

// Only a single, unambiguous reference can drive a task-specific action.
function singleTaskReference(warning: string) {
  const match = warning.match(taskReference);
  if (!match || match.index === undefined) return;
  if (taskReference.test(warning.slice(match.index + match[0].length))) return;
  return match;
}

export function warningTaskNumber(warning: string) {
  const number = singleTaskReference(warning)?.[2];
  return number ? Number(number) : undefined;
}

export function renumberTaskWarning(warning: string, before: readonly string[], after: readonly string[]) {
  const match = singleTaskReference(warning);
  if (!match) return warning;
  const [reference, prefix, number] = match;
  const id = before[Number(number) - 1];
  const index = id ? after.indexOf(id) : -1;
  if (index + 1 === Number(number)) return warning;
  const replacement = prefix + (index + 1);
  // Keep the text but drop the action if the task disappeared or the new number would overflow.
  const fits = warning.length - reference.length + replacement.length <= warningLengthLimit;
  return warning.replace(reference, index < 0 || !fits ? prefix + '—' : replacement);
}

export function examQualityCheck(warning: string, language: Brief['language']) {
  if (!/\b(?:schülerantwort(?:en)?|der schüler|die schülerin)\b/i.test(warning)) return warning;
  const task = warningTaskNumber(warning);
  if (language === 'de') {
    const prefix = task ? 'Teilaufgabe ' + task + ': ' : '';
    if (/argument|nachbarquartier/i.test(warning))
      return prefix + 'Erwartete Gegenargumente und Folgen im Erwartungshorizont ergänzen.';
    if (/\bM3\b/i.test(warning))
      return prefix + 'Prüfe, ob die Aufgabenstellung und der Erwartungshorizont beide auf M3 verweisen.';
    return prefix + 'Prüfe, ob der Erwartungshorizont die erwarteten Antworten und Punktkriterien vollständig beschreibt.';
  }
  return (task ? 'Task ' + task + ': ' : '') +
    'Check that the marking key covers the expected answers and the criteria for awarding points.';
}

export function examStudentInstructions(instructions: string, brief: Brief, prompts: string[], materials: number) {
  if (!isExamPlan(brief)) return instructions;
  const compact = (value: string) => value.trim().replace(/\s+/g, ' ').toLowerCase();
  const current = compact(instructions);
  const containsTask = prompts.some((prompt) => {
    const stem = compact(prompt);
    return stem.length >= 16 && current.includes(stem) ||
      current.length >= 24 && stem.startsWith(current.replace(/[.…]+$/, ''));
  });
  if (current && !containsTask) {
    return instructions;
  }
  if (brief.language === 'de') {
    const duration = brief.duration ? 'Bearbeitungszeit: ' + brief.duration + ' Minuten. ' : '';
    const sources = materials > 0 ? ' Achten Sie auf klare Materialbezüge (M1' + (materials > 1 ? '–M' + materials : '') + ').' : '';
    return duration + 'Alle Aufgaben sind verpflichtend.' + sources + ' Strukturieren Sie Ihre Argumentation.';
  }
  const duration = brief.duration ? 'Time allowed: ' + brief.duration + ' minutes. ' : '';
  const sources = materials > 0 ? ' Refer to the relevant materials (M1' + (materials > 1 ? '–M' + materials : '') + ').' : '';
  return duration + 'Answer all tasks.' + sources + ' Organize your reasoning clearly.';
}

export function afbTargets(brief: Brief) {
  const levels = ['I', 'II', 'III'] as const;
  const explicitPoints = new Map(
    [...brief.brief.matchAll(/\bAFB\s+(III|II|I)\b\s*[,·:-]?\s*(\d{1,3})\s*(?:Pkt\.?|Punkte\b|points\b)/gi)]
      .map((match) => [match[1].toUpperCase(), Number(match[2])]),
  );
  if (explicitPoints.size) {
    const total = brief.totalPoints ?? 0;
    const points = levels.map((level) => explicitPoints.get(level) ?? 0);
    return {
      valid: total > 0 && points.every((value) => value > 0) && points.reduce((sum, value) => sum + value, 0) === total,
      areas: levels.map((level, index) => ({ level, points: points[index], share: total ? Math.round(points[index] * 100 / total) : 0 })),
    };
  }
  const weights = new Map(
    [...brief.brief.matchAll(/\bAFB\s+(III|II|I)\b[^%\r\n]{0,120}?(\d{1,3})\s*%/gi)].map((match) => [
      match[1].toUpperCase(),
      Number(match[2]),
    ]),
  );
  if (!weights.size) return;
  const shares = levels.map((level) => weights.get(level) ?? 0);
  const total = brief.totalPoints ?? 0;
  const first = Math.round((total * shares[0]) / 100);
  const second = Math.round((total * shares[1]) / 100);
  const budgets = [first, second, total - first - second];
  return {
    valid:
      shares.every((share) => share > 0) &&
      shares.reduce((sum, share) => sum + share, 0) === 100 &&
      budgets.every((points) => points > 0),
    areas: levels.map((level, index) => ({ level, share: shares[index], points: budgets[index] })),
  };
}
