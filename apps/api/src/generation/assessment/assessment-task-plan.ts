import { z } from 'zod';
import { afbTargets, type Brief } from '../../../../../libs/contracts/src/index';
import { modelAssessmentSchema } from './assessment-output-schema';
import { assessmentRequirements, requestedTaskCount } from './assessment-requirements';

const section = modelAssessmentSchema.shape.sections.element;
const task = section.shape.questions.element.omit({ points: true });

export function assessmentMarkPlan(brief: Brief) {
  const total = brief.totalPoints;
  if (!total || brief.mix || requestedTaskCount(brief) !== undefined) return;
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

export function markedTaskSlots(plan: NonNullable<ReturnType<typeof assessmentMarkPlan>>) {
  const schema = modelAssessmentSchema
    .omit({ sections: true })
    .extend({
      sections: z.strictObject(
        Object.fromEntries(
          plan.map((group) => [
            group.key,
            section
              .omit({ questions: true })
              .extend({ questions: z.strictObject(Object.fromEntries(group.tasks.map((item) => [item.key, task]))) }),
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
          return { ...heading, questions: group.tasks.map((item) => ({ ...questions[item.key], points: item.marks })) };
        }),
      };
    },
  };
}

// Fixed slots constrain the model to the requested practice scope. Points are
// still generated and checked against the teacher's total when one is supplied.
export function abiturTaskSlots(brief: Brief) {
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
                  Object.fromEntries(keys(group.count).map((key) => [key, section.shape.questions.element])),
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
          const heading = value.title.replace(/^(?:\s*AFB\s*(?:III|II|I)\b\s*[:–—-]?\s*)+/i, '');
          return {
            ...value,
            title: ((group.label ? group.label + ': ' : '') + heading).slice(0, 140),
            questions: keys(group.count).map((key) => value.questions[key]),
          };
        }),
      };
    },
  };
}
