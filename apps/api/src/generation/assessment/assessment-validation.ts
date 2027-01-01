import { randomUUID } from 'node:crypto';
import { additiveRubricPoints, assessmentSchema, examQualityCheck, examStudentInstructions, scoringGuidance, type Assessment } from '../../../../../libs/contracts/src/index';
import type { GenerationContext } from '../generation-provider';
import { modelAssessmentSchema, type ModelAssessment } from './assessment-output-schema';
import { afbAreas, assessmentRequirements, atlasPlaceholder } from './assessment-requirements';
import { applyPointBudget } from './assessment-task-plan';
import { sourceCoverageIssues } from './assessment-source-coverage';
import { comparable, examQuestionCheck } from './exam-reference';

export class InvalidAssessmentError extends Error {}

// Check explicit subject labels. Terms inside tasks may legitimately cross subjects.
const subjectLabels = [
  /^(?:geographie|geografie|geography|erdkunde)\b/,
  /^(?:chemie|chemistry)\b/,
  /^(?:biologie|biology)\b/,
  /^(?:physik|physics)\b/,
  /^(?:mathematik|mathematics|maths?)\b/,
];
const examTitlePrefix =
  /^(?:(?:abitur(?:pr[uü]fung|klausur|orientiert(?:e[rsnm]?)?)?|[uü]bungsklausur|pr[uü]fung|klausur|exam|assessment|fach|in|f[uü]r)\s+)+/;

function subjectGroup(label: string) {
  return subjectLabels.findIndex((aliases) => aliases.test(label));
}

function copiesTeacherGuidance(studentText: string, context: GenerationContext) {
  const teacherText = [context.settings.brief.brief, context.settings.brief.documentType?.guidance ?? ''];
  const normalized = ' ' + comparable(studentText) + ' ';
  return teacherText.some((text) => {
    const words = comparable(text).split(' ').filter(Boolean);
    return words.some(
      (_, index) =>
        index + 12 <= words.length && normalized.includes(' ' + words.slice(index, index + 12).join(' ') + ' '),
    );
  });
}

export function removeCopiedInstructions(output: unknown, context: GenerationContext) {
  const parsed = modelAssessmentSchema.safeParse(output);
  if (!parsed.success) return { output, warnings: [] };
  const draft = parsed.data;
  const fields = [draft, ...draft.sections];
  if (!copiesTeacherGuidance(fields.map((field) => field.instructions).join(' '), context))
    return { output, warnings: [] };
  for (const field of fields) {
    if (copiesTeacherGuidance(field.instructions, context)) field.instructions = '';
  }
  // A copied passage can span more than one instruction field.
  if (copiesTeacherGuidance(fields.map((field) => field.instructions).join(' '), context)) {
    for (const field of fields) field.instructions = '';
  }
  return {
    output: draft,
    warnings: [
      context.settings.brief.language === 'de'
        ? 'Kopierte Planungshinweise wurden aus den Anweisungen für Schülerinnen und Schüler entfernt. Prüfe die Anweisungen vor der Weitergabe.'
        : 'Copied teacher guidance was removed from the student instructions. Check the instructions before sharing.',
    ],
  };
}

export function draftIssue(output: ModelAssessment, context: GenerationContext) {
  const questions = output.sections.flatMap((section) => section.questions);
  if (context.existing && questions.length !== 1) return 'Return exactly one replacement question.';
  if (
    context.existing &&
    context.settings.taskEdit !== 'rubric' &&
    context.settings.brief.documentType?.audience !== 'teacher' &&
    comparable(questions[0].prompt) === comparable(context.existing.prompt)
  ) {
    return 'The replacement repeated the original question. Write a different task on the same topic using a new example.';
  }
  const issues: string[] = [];
  const prompts = questions.map((question) => comparable(question.prompt));
  if (new Set(prompts).size !== prompts.length) {
    issues.push('The model repeated a question. Try a new draft with distinct tasks.');
  }
  const subject = subjectGroup(comparable(context.settings.brief.subject));
  const titleSubject = subjectGroup(comparable(output.title).replace(examTitlePrefix, ''));
  if (!context.existing && subject >= 0 && titleSubject >= 0 && subject !== titleSubject) {
    issues.push(
      'The draft title names a different subject. Rewrite the assessment for the subject selected in the plan: ' +
        context.settings.brief.subject +
        '. Use only material that supports that subject and its learning objectives.',
    );
  }
  if (
    copiesTeacherGuidance(
      [output.instructions, ...output.sections.map((section) => section.instructions)].join(' '),
      context,
    )
  ) {
    issues.push(
      'Student instructions copy the teacher brief or reusable generation guidance. Replace them with concise directions addressed to students. Never print instructions about creating the assessment.',
    );
  }
  const requirements = !context.existing && assessmentRequirements(context.settings.brief);
  if (requirements) {
    if (questions.length < requirements.minimumQuestions)
      issues.push(
        'The Abitur practice is too short. Supply at least ' +
          requirements.minimumQuestions +
          ' substantial tasks, including application and evaluation, rather than a definition quiz.',
      );
    if (output.sections.length < requirements.minimumSections)
      issues.push('Create separate sections for ' + requirements.cognitiveAreas.join(', ') + '.');
    if (requirements.cognitiveAreas.length) {
      for (const area of afbAreas) {
        const sections = output.sections.filter((section) => area.heading.test(section.title));
        if (!sections.some((section) => section.questions.some((question) => area.operator.test(question.prompt))))
          issues.push(
            'Missing substantive tasks for ' +
              area.label +
              '. Use that AFB label in the section title and an appropriate task operator.',
          );
        if (
          context.settings.inclusions?.citations !== false &&
          context.evidence.length &&
          sections.length &&
          !sections.some((section) => section.questions.some((question) => question.citations.length))
        )
          issues.push('Ground ' + area.label + ' in the supplied excerpts and cite its supporting evidence.');
      }
    }
  }
  issues.push(...sourceCoverageIssues(output, context));
  if (context.existing && questions[0].points !== context.existing.points)
    issues.push('Keep the original point value for the replacement question.');
  if (context.settings.inclusions?.citations !== false &&
      questions.some(question => question.citations.some(id => id > context.evidence.length) ||
        question.rubricRows?.some(row => row.citation !== undefined && row.citation > context.evidence.length))) {
    issues.push(context.evidence.length
      ? 'The model cited material outside the supplied excerpts. Use only the supplied excerpt numbers.'
      : 'The model cited material outside the supplied excerpts. Return empty citation arrays and omit rubric citations because no excerpts were provided.');
  }
  const requireKey = context.settings.inclusions?.teacher !== false &&
    context.settings.taskEdit !== 'wording' && context.settings.taskEdit !== 'stem';
  const incomplete = requireKey ? questions.flatMap((question, i) =>
    !question.answer.trim() || (question.points > 0 && !question.rubric.trim() && !question.rubricRows?.length) ? [i + 1] : [],
  ) : [];
  if (incomplete.length) {
    issues.push(
      'The model did not supply an answer and scoring guidance for every question. Write a concrete answer ' +
        'and complete scoring guidance for question(s) ' +
        incomplete.join(', ') +
        '.',
    );
  }
  if (
    !context.existing &&
    atlasPlaceholder(context.settings.brief) &&
    !output.sections.some((section) =>
      [section.instructions, ...section.questions.map((question) => question.prompt)].some(
        (text) => /atlas/i.test(text) && /\bS\.\s*_{2,}/i.test(text),
      ),
    )
  ) {
    issues.push(
      'The draft is missing an atlas task with the requested page placeholder. Include an atlas instruction with “S. ___”.',
    );
  }
  if (context.settings.taskEdit === 'rubric' && !questions[0]?.rubricRows?.length) {
    issues.push('Return scoring criteria as structured rubricRows.');
  }
  if (requireKey && questions.some((question) => question.rubricRows?.length && (
    question.rubricRows.some((row) => (row.tag === 'alternative' || row.tag === 'misconception') && row.points !== 0) ||
    question.rubricRows.reduce((sum, row) => sum + row.points, 0) !== question.points
  ))) {
    issues.push('The rubric row points must add up to the points assigned to their task.');
  }
  if (requireKey && questions.some((question) => {
    const awarded = additiveRubricPoints(question.rubric);
    return awarded !== undefined && awarded !== question.points;
  })) {
    issues.push('The explicit scoring guidance points must add up to the points assigned to their task.');
  }
  const references = context.referenceText ?? context.format.map((item) => item.text);
  if (context.settings.taskEdit !== 'rubric' && references.length && context.settings.brief.documentType?.audience !== 'teacher') {
    const isCopied = examQuestionCheck(references);
    const copied = questions.flatMap((question, i) => (isCopied(question.prompt) ? [i + 1] : []));
    if (copied.length)
      issues.push(
        'The model copied or closely repeated reference tasks at position(s) ' +
          copied.join(', ') +
          '. Invent a different task for those topics, including a new scenario and different calculation inputs where relevant.',
      );
  }
  return issues.length ? issues.join(' ') : undefined;
}

export function validateAssessment(raw: unknown, context: GenerationContext, previous?: Assessment | null): Assessment {
  const result = modelAssessmentSchema.safeParse(raw);
  if (!result.success)
    throw new InvalidAssessmentError(
      'The model returned an incomplete assessment. Try a shorter or more specific brief.',
    );
  const { settings, evidence, existing, format } = context;
  const output = result.data;
  if (!existing) applyPointBudget(output, settings.brief);
  const questions = output.sections.flatMap((section) => section.questions);
  if ((existing && questions.length !== 1) || questions.length > 40) {
    throw new InvalidAssessmentError(
      'The model returned the wrong number of questions. Retry with a more specific brief.',
    );
  }
  const issue = draftIssue(output, context);
  if (issue) throw new InvalidAssessmentError(issue);
  const warnings = output.warnings.map((warning) => examQualityCheck(warning, settings.brief.language));
  const citationId = (index: number) => {
    const item = evidence[index - 1];
    if (!item) throw new InvalidAssessmentError('The model cited material outside the supplied excerpts. Retry generation.');
    return item.id;
  };
  if (settings.inclusions?.citations !== false && !settings.taskEdit && questions.some((question) => question.citations.length === 0)) {
    warnings.push(
      settings.brief.language === 'de'
        ? 'Einige Aufgaben haben keinen Quellenbeleg. Prüfe diese vor der Weitergabe.'
        : 'Some questions have no cited excerpt. Review them before sharing.',
    );
  }
  const oldQuestions = previous?.sections.flatMap((section) => section.questions) ?? [];
  const oldSections = previous?.sections ?? [];
  const usedIds = new Set<string>();
  return assessmentSchema.parse({
    ...output,
    instructions: existing ? output.instructions : examStudentInstructions(
      output.instructions, settings.brief, questions.map((question) => question.prompt),
      settings.sources.filter((source) => source.role === 'stimulus').length,
    ),
    warnings,
    evidence: [...format, ...evidence],
    sections: output.sections.map((section) => {
      const previousSection = oldSections.find((item) => item.title === section.title && !usedIds.has(item.id));
      const sectionId = previousSection?.id ?? randomUUID();
      usedIds.add(sectionId);
      return {
        ...section,
        id: sectionId,
        questions: section.questions.map((question) => {
          const old =
            !existing && oldQuestions.find((item) => item.prompt === question.prompt && !usedIds.has(item.id));
          const id = old ? old.id : randomUUID();
          usedIds.add(id);
          const includeKey = settings.inclusions?.teacher !== false;
          const includeCitations = settings.inclusions?.citations !== false;
          const rows = question.rubricRows?.filter((row) =>
            settings.inclusions?.alternatives !== false || (row.tag !== 'alternative' && row.tag !== 'misconception'),
          );
          return {
            ...question,
            id,
            answer: includeKey ? question.answer : '',
            rubric: includeKey ? scoringGuidance(question) : '',
            rubricRows: includeKey ? rows?.map(({ citation, ...row }) => ({
              ...row,
              citation: includeCitations && citation !== undefined ? citationId(citation) : undefined,
            })) : undefined,
            citations: includeCitations ? [...new Set(question.citations)].map(citationId) : [],
          };
        }),
      };
    }),
  });
}
