import type { Brief } from '../../../../../libs/contracts/src/index';

export const afbAreas = [
  { level: 'I', label: 'AFB I: Reproduktion', heading: /\bAFB\s*I\b|reproduktion|grundwissen|recall/i, operator: /./s },
  {
    level: 'II',
    label: 'AFB II: Anwendung und Analyse',
    heading: /\bAFB\s*II\b|anwendung|analyse|application|analysis/i,
    operator: /analys|erklär|erläut|vergleich|untersuch|berechn|anwenden|wende|ermittel|arbeit.{1,120}heraus|ordn.{1,120}ein\b|leit.{1,120}ab\b|stell.{1,120}gegenüber|explain|compare|apply|calculat|interpret/i,
  },
  {
    level: 'III',
    label: 'AFB III: Transfer und Bewertung',
    heading: /\bAFB\s*III\b|transfer|bewertung|beurteilung|evaluation/i,
    operator:
      /beurteil|bewert|erörter|diskut|begründe|begr[uü]nd|entwick|prüf|evaluate|assess|justify|discuss|propose|design|argue|stellung|wägen.{1,120}ab\b|abwäg|entscheiden|reflektier|überprüf|kritisch.{1,80}auseinander/i,
  },
];

export function requestedTaskCount(brief: Brief) {
  const plan = brief.brief + ' ' + brief.mix;
  if (/\b(?:genau\s+eine\s+(?:Aufgabe|Frage)|exactly\s+one\s+(?:question|task))\b/i.test(plan)) return 1;
  const match = /\b(?:genau|exactly)\s+(\d+)\s+(?:aufgaben?|fragen?|questions?|tasks?)\b/i.exec(plan);
  return match ? Number(match[1]) : undefined;
}

export function assessmentRequirements(brief: Brief) {
  if (
    brief.documentType?.audience === 'teacher' ||
    !/abitur/i.test([brief.brief, brief.documentType?.title, brief.documentType?.guidance].join(' '))
  )
    return undefined;
  const count = requestedTaskCount(brief) ?? (/\bAFB\s+(?:I|II|III)\b[^%\r\n]{0,120}\d\s*%/i.test(brief.brief) ? 3 : 6);
  return {
    minimumQuestions: Math.min(40, Math.max(1, count)),
    minimumSections: count >= 3 ? 3 : 1,
    cognitiveAreas: count >= 3 ? afbAreas.map((area) => area.label) : [],
    level: brief.grade || 'Gymnasiale Oberstufe / Abitur practice',
    scope:
      'Create substantial, connected tasks rather than a short definition quiz. Include concrete application and reasoned evaluation. These are practice requirements, not a claim of official exam compliance.',
    unspecifiedSettings:
      'If duration or total points are unspecified, choose a suitable practice scope and explain assumptions in teacherNotes. Do not claim that missing settings were supplied.',
  };
}

export function atlasPlaceholder(brief: Brief) {
  return /atlas/i.test(brief.brief) ? brief.brief.match(/\bS\.\s*_{2,}/i)?.[0] : undefined;
}
