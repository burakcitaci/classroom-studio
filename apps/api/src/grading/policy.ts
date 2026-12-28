import {
  gradeFromPoints,
  readinessIssues,
  scoringGuidance,
  totalPoints,
  defaultInclusions,
  type Revision,
  type Criterion,
  type GradingQuestion,
  type NewPaper,
  type MappedAnswer,
  type Suggestion,
  type PaperReview,
} from '../../../../libs/contracts/src';
import { ApplicationError } from '../application-error';
export function requireValid(ok: unknown): asserts ok {
  if (!ok) throw new ApplicationError('invalid', 'Check the answers and scoring criteria.');
}
export function rubric({ draft, settings, kind }: Revision) {
  const included = settings.inclusions ?? defaultInclusions;
  const issues = readinessIssues(draft, settings.brief, true).map((i) => ('question' in i ? i.question : 0));
  if (kind !== 'Ready' || !included.teacher || !included.student || !totalPoints(draft)) issues.push(0);
  let number = 0;
  const questions: GradingQuestion[] = [];
  for (const section of draft.sections)
    for (const q of section.questions) {
      number++;
      if (!q.points) continue;
      const rows = q.rubricRows ?? [];
      const criteria = rows.length
        ? rows.flatMap((r, i) =>
            r.points ? [{ id: q.id + '/row/' + i, text: r.text, maxPoints: r.points, tag: r.tag }] : [],
          )
        : [{ id: q.id + '/summary', text: scoringGuidance(q), maxPoints: q.points, tag: undefined }];
      if (criteria.some((r) => !r.text.trim() || r.tag === 'alternative' || r.tag === 'misconception'))
        issues.push(number);
      questions.push({
        questionId: q.id,
        number,
        prompt: q.prompt,
        answerKey: q.answer,
        criteria,
        guidance: rows.filter((r) => !r.points).map((r) => (r.tag ?? '') + ' ' + r.text),
        instructions: [draft.instructions, section.instructions].join('\n'),
      });
    }
  return { questions, issues: [...new Set(issues)] };
}
export function score(
  rows: Criterion[],
  awards: { criterionId: string; points: number | null }[],
  scale: NewPaper['scale'],
) {
  const remaining = new Map(rows.map((r) => [r.id, r.maxPoints]));
  let earned = 0;
  for (const { criterionId, points } of awards) {
    const max = remaining.get(criterionId);
    requireValid(max && points !== null && Number.isInteger(points) && points >= 0 && points <= max);
    remaining.delete(criterionId);
    earned += points;
  }
  const possible = rows.reduce((s, r) => s + r.maxPoints, 0);
  if (remaining.size || !possible) return null;
  return gradeFromPoints(earned, possible, scale);
}
export function aiScores(
  rows: Criterion[],
  proposals: Pick<Suggestion, 'criterionId' | 'points'>[],
  scale: NewPaper['scale'],
) {
  const marks = proposals.filter((a) => a.points !== null);
  const suggestedScore = score(rows, marks, scale);
  if (suggestedScore || !marks.length) return { suggestedScore };

  // Only count criteria with validated marks. A partial result cannot earn a grade label.
  const marked = new Set(marks.map((a) => a.criterionId));
  const possible = rows.reduce((sum, row) => sum + (marked.has(row.id) ? row.maxPoints : 0), 0);
  const earned = marks.reduce((sum, a) => sum + (a.points ?? 0), 0);
  return { suggestedScore, aiSubtotal: { earned, possible } };
}
export function validateReview(rows: Criterion[], review: PaperReview, scale: NewPaper['scale']) {
  for (const d of review.decisions) {
    const proposed = review.suggestions.find((s) => s.criterionId === d.criterionId)?.points;
    if (d.action === 'accept') requireValid(proposed === d.points);
  }
  return score(rows, review.decisions, scale);
}
export function mapAnswers(text: string, questions: GradingQuestion[], draft?: Revision['draft']): MappedAnswer[] {
  // Keep the full extraction for comparison. Exclude print furniture only from candidates.
  const printed = new Set(draft?.sections.flatMap((s) => [s.title, s.instructions]).filter(Boolean));
  text = text
    .split('\n')
    .filter(
      (line) =>
        !printed.has(line.trim()) &&
        !/^(?:Seite|Page) \d+ (?:von|of) \d+$/i.test(line.trim()) &&
        !(draft && /^\d{1,2}[./]\d{1,2}[./]\d{2,4},?\s+\d{1,2}:\d{2}/.test(line) && line.endsWith(draft.title)),
    )
    .join('\n');
  const heads = [
    ...text.matchAll(
      /^(?:Q|Question|Aufgabe|Frage)[ \t]*(\d+)[ \t]*:?[ \t]*(?:\/\s*\d+\s*(?:points?|Punkte?))?[ \t]*$/gim,
    ),
  ];
  if (heads.some((h, i) => !questions.some((q) => q.number === +h[1]) || (i && +heads[i - 1][1] >= +h[1]))) return [];
  return heads.flatMap((h, i) => {
    const q = questions.find((q) => q.number === +h[1])!;
    let answer = text.slice(h.index! + h[0].length, heads[i + 1]?.index).trim();
    if (answer === q.prompt || answer.startsWith(q.prompt + '\n')) answer = answer.slice(q.prompt.length).trim();
    return answer ? [{ kind: 'text' as const, questionId: q.questionId, text: answer }] : [];
  });
}
