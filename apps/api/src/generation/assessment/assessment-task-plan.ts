import { z } from 'zod';
import { afbTargets, rescaleAdditiveRubric, type Brief } from '../../../../../libs/contracts/src/index';
import { modelAssessmentSchema, type ModelAssessment } from './assessment-output-schema';
import { afbAreas, assessmentRequirements, requestedTaskCount } from './assessment-requirements';

// Use model scores as weights. Largest remainders keep integer totals exact,
// even if the draft omitted marks or the budget does not divide evenly.
function allocate(items: { points: number }[], budget: number) {
  const total = items.reduce((sum, item) => sum + item.points, 0);
  if (!items.length || total === budget) return;
  const shares = items.map((item) => ({
    item,
    quota: total ? (item.points * budget) / total : budget / items.length,
  }));
  let remaining = budget;
  for (const { item, quota } of shares) {
    item.points = Math.floor(quota);
    remaining -= item.points;
  }
  shares.sort((a, b) => (b.quota % 1) - (a.quota % 1));
  for (const { item } of shares.slice(0, remaining)) item.points++;
}

// Only operate on the parsed model response. Saved drafts and teacher edits
// have their own point checks in the editor and approval workflow.
export function applyPointBudget(draft: ModelAssessment, brief: Brief) {
  const questions = draft.sections.flatMap(section => section.questions);
  if (brief.totalPoints !== null) {
    const target = afbTargets(brief);
    const groups = afbAreas.map(area => draft.sections
      .filter(section => area.heading.test(section.title))
      .flatMap(section => section.questions));
    const grouped = groups.flat();
    if (target?.valid && groups.every(group => group.length) &&
        grouped.length === questions.length && new Set(grouped).size === questions.length) {
      groups.forEach((group, index) => allocate(group, target.areas[index].points));
    } else {
      allocate(questions, brief.totalPoints);
    }
  }
  for (const question of questions) {
    const criteria = [];
    for (const row of question.rubricRows ?? []) {
      if (row.tag === 'alternative' || row.tag === 'misconception') row.points = 0;
      else criteria.push(row);
    }
    if (brief.totalPoints !== null) allocate(criteria, question.points);
    if (!question.rubricRows?.length) {
      question.rubric = rescaleAdditiveRubric(question.rubric, question.points) ?? question.rubric;
    }
  }
}

const section = modelAssessmentSchema.shape.sections.element;
const question = section.shape.questions.element;
const task = question.omit({ points: true });

function areaTitle(title: string, label?: string) {
  if (!label?.startsWith('AFB ')) return title;
  const heading = title.replace(/^(?:\s*AFB\s*(?:III|II|I)\b\s*[:–—-]?\s*)+/i, '');
  return (label + (heading ? ': ' + heading : '')).slice(0, 140);
}

// Constrain the model while it writes the first task. Keep the normal parser
// and quality checks for providers that ignore JSON Schema patterns.
function areaPrompt(label: string | undefined, language?: Brief['language']) {
  if (!language) return question.shape.prompt;
  const german = language === 'de';
  if (label === 'AFB II')
    return question.shape.prompt.meta({ pattern: german ? '^(Analysieren Sie |Vergleichen Sie |Untersuchen Sie ).+$' : '^(Analyze |Analyse |Compare |Explain ).+$' });
  if (label === 'AFB III')
    return question.shape.prompt.meta({ pattern: german ? '^(Beurteilen Sie |Bewerten Sie |Erörtern Sie ).+$' : '^(Evaluate |Assess |Justify |Discuss ).+$' });
  return question.shape.prompt;
}

export function assessmentMarkPlan(brief: Brief) {
  const total = brief.totalPoints;
  if (!total) return;
  const count = requestedTaskCount(brief);
  if (count === 1) {
    return [{ key: 'section1', area: 'Single task', tasks: [{ key: 'task1', marks: total }] }];
  }
  if (brief.mix || count !== undefined) return;
  const target = afbTargets(brief);
  if (!target?.valid) return;
  return target.areas.map(({ level: area, points }) => {
    const split = Math.ceil(points / 2);
    return {
      key: 'afb' + area,
      area: 'AFB ' + area,
      tasks: (points >= 10 ? [split, points - split] : [points]).map((marks, index) => ({
        key: 'task' + (index + 1),
        marks,
      })),
    };
  });
}

export function markedTaskSlots(plan: NonNullable<ReturnType<typeof assessmentMarkPlan>>, language?: Brief['language']) {
  const schema = modelAssessmentSchema
    .omit({ sections: true })
    .extend({
      sections: z.strictObject(
        Object.fromEntries(
          plan.map((group) => [
            group.key,
            section
              .omit({ questions: true })
              .extend({
                questions: z.strictObject(Object.fromEntries(group.tasks.map((item, index) => [
                  item.key, index === 0 ? task.extend({ prompt: areaPrompt(group.area, language) }) : task,
                ]))),
              }),
          ]),
        ),
      ),
    });
  return {
    schema,
    project(output: unknown) {
      const result = schema.safeParse(output);
      if (!result.success) return null;
      const { sections, ...fields } = result.data;
      return {
        ...fields,
        sections: plan.map((group) => {
          const { questions, ...heading } = sections[group.key];
          return {
            ...heading,
            title: areaTitle(heading.title, group.area),
            questions: group.tasks.map((item) => ({ ...questions[item.key], points: item.marks })),
          };
        }),
      };
    },
  };
}

export function abiturTaskSlots(brief: Brief, language?: Brief['language']) {
  const requirements = assessmentRequirements(brief);
  if (!requirements) return undefined;
  const groups = Array.from({ length: requirements.minimumSections }, (_, i) => ({
    key: 'area' + (i + 1),
    label: requirements.cognitiveAreas[i]?.split(':')[0],
    count:
      Math.floor(requirements.minimumQuestions / requirements.minimumSections) +
      Number(i < requirements.minimumQuestions % requirements.minimumSections),
  }));
  const keys = (count: number) => Array.from({ length: count }, (_, i) => 'task' + (i + 1));
  const schema = modelAssessmentSchema
    .omit({ sections: true })
    .extend({
      sections: z.strictObject(
        Object.fromEntries(
          groups.map((group) => [
            group.key,
            section
              .omit({ questions: true })
              .extend({
                questions: z.strictObject(
                  Object.fromEntries(keys(group.count).map((key, index) => [
                    key, index === 0 ? question.extend({ prompt: areaPrompt(group.label, language) }) : question,
                  ])),
                ),
              }),
          ]),
        ),
      ),
    });
  return {
    schema,
    project(output: unknown) {
      const parsed = schema.safeParse(output);
      if (!parsed.success) return null;
      return {
        ...parsed.data,
        sections: groups.map((group) => {
          const value = parsed.data.sections[group.key];
          return {
            ...value,
            title: areaTitle(value.title, group.label),
            questions: keys(group.count).map((key) => value.questions[key]),
          };
        }),
      };
    },
  };
}
