// Match only clearly additive awards, not descending full/partial-credit levels.
const additiveAward = /(^|[,;]\s*|[.!?]\s+|\n\s*)(\d{1,3})(\s+)(Punkte?|points?)(?=\s+(?:für|for)\b)/gim;

function additiveAwards(rubric: string) {
  const awards = [...rubric.matchAll(additiveAward)].map((match) => Number(match[2]));
  return awards.length >= 2 && awards.every((points) => points > 0) ? awards : undefined;
}

export function additiveRubricPoints(rubric: string): number | undefined {
  return additiveAwards(rubric)?.reduce((sum, points) => sum + points, 0);
}

// Generated prose can predate an exact task budget. Preserve each criterion and
// distribute the revised marks with largest remainders; never change teacher edits.
export function rescaleAdditiveRubric(rubric: string, points: number): string | undefined {
  const awards = additiveAwards(rubric);
  if (!awards || !Number.isInteger(points) || points < awards.length) return undefined;
  if (awards.reduce((sum, value) => sum + value, 0) === points) return rubric;
  const remainder = points - awards.length;
  const weights = awards.map((value) => value - 1);
  const weightTotal = weights.reduce((sum, value) => sum + value, 0);
  const quotas = weights.map((weight) => weightTotal ? weight * remainder / weightTotal : remainder / awards.length);
  const adjusted = quotas.map((quota) => 1 + Math.floor(quota));
  let left = points - adjusted.reduce((sum, value) => sum + value, 0);
  const order = quotas.map((quota, index) => ({ index, fraction: quota % 1 }))
    .sort((a, b) => b.fraction - a.fraction || a.index - b.index);
  for (const { index } of order) {
    if (!left) break;
    adjusted[index]++;
    left--;
  }
  let index = 0;
  const result = rubric.replace(additiveAward, (_match, prefix: string, _value: string, space: string, unit: string) => {
    const value = adjusted[index++];
    const stem = unit.replace(/[es]$/i, '');
    return prefix + value + space + stem + (value === 1 ? '' : /^punkt/i.test(unit) ? 'e' : 's');
  });
  return result.length <= 3500 ? result : undefined;
}

// Only rescale explicit descending levels ending in zero. Separate awards
// can be additive, so their values must never be inferred from the first row.
export function scoringGuidance(question: {
  rubric: string;
  points: number;
  rubricRows?: readonly { points: number; text: string }[];
}): string {
  const { rubric, points, rubricRows } = question;
  if (rubricRows?.length && (!rubric.trim() || rubric.trim().toLowerCase() === 'rubricrows')) {
    return '';
  }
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
