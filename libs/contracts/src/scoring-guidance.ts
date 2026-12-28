// Only rescale explicit descending levels ending in zero. Separate awards
// can be additive, so their values must never be inferred from the first row.
export function scoringGuidance(question: {
  rubric: string;
  points: number;
  rubricRows?: readonly unknown[];
}): string {
  const { rubric, points, rubricRows } = question;
  if (rubricRows?.length || !Number.isInteger(points) || points <= 0) return rubric;
  const label = /(^|[.!?;]\s+|\n\s*)(\d{1,3})[ \t]+(Punkte?|points?)(?=\s*:)/gi;
  const levels = [...rubric.matchAll(label)];
  if (levels.length < 2 || levels[0].index !== 0 || Number(levels.at(-1)?.[2]) !== 0) return rubric;
  const maximum = Number(levels[0][2]);
  if (maximum === points || points < levels.length - 1) return rubric;
  if (levels.some((m, i) => i > 0 && Number(m[2]) >= Number(levels[i - 1][2]))) return rubric;

  let previous = points + 1;
  let remaining = levels.length;
  const result = rubric.replace(label, (_, prefix: string, value: string, unit: string) => {
    // Reserve a distinct integer for each lower level after rounding.
    remaining--;
    const scaled = Math.max(remaining, Math.min(previous - 1, Math.round((Number(value) * points) / maximum)));
    previous = scaled;
    const singular = unit.replace(/[es]$/i, '');
    const suffix = /^punkt/i.test(unit) ? 'e' : 's';
    return prefix + scaled + ' ' + singular + (scaled === 1 ? '' : suffix);
  });
  return result.length <= 3500 ? result : rubric;
}
