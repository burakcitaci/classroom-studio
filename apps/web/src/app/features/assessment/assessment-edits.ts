import {
  assessmentLimits,
  questionSchema,
  type Assessment,
  type Job,
} from '../../../../../../libs/contracts/src';

// Return a new draft only after the replacement and its evidence pass validation.
export function applyQuestionPreview(draft: Assessment, job: Job) {
  const section = draft.sections.find((row) => row.questions.some((q) => q.id === job.settings.questionId));
  if (!section || !job.preview) return 'missing';
  const current = section.questions.findIndex((question) => question.id === job.settings.questionId);
  const previous = section.questions[current];
  if (job.settings.taskEdit) {
    const currentTask = questionSchema.safeParse(previous);
    const base = questionSchema.safeParse(job.taskBase);
    if (!currentTask.success || !base.success || JSON.stringify(base.data) !== JSON.stringify(currentTask.data)) {
      return 'stale';
    }
  }
  let updated = structuredClone(job.preview);
  if (job.settings.taskEdit === 'wording' || job.settings.taskEdit === 'stem') {
    updated = { ...previous, prompt: updated.prompt };
  }
  if (job.settings.taskEdit === 'rubric') {
    updated = {
      ...previous,
      answer: updated.answer,
      rubric: updated.rubric,
      rubricRows: updated.rubricRows,
      citations: [...new Set([...previous.citations, ...updated.citations])].slice(0, assessmentLimits.citations),
    };
  }
  if (!job.settings.taskEdit) {
    updated = { ...updated, id: previous.id, title: previous.title ?? updated.title, points: previous.points };
  }
  const linked = new Set(updated.citations);
  for (const row of updated.rubricRows ?? []) {
    if (row.citation) linked.add(row.citation);
  }
  const available = new Set([...draft.evidence.map((item) => item.id), ...job.evidence.map((item) => item.id)]);
  const ids = new Set(draft.evidence.map((item) => item.id));
  const additions = job.evidence.filter((item) => linked.has(item.id) && !ids.has(item.id));
  if ([...linked].some((id) => !available.has(id)) || ids.size + additions.length > assessmentLimits.evidence) {
    return 'evidence';
  }
  const questions = section.questions.slice();
  questions[current] = updated;
  return {
    ...draft,
    sections: draft.sections.map((item) => item === section ? { ...section, questions } : item),
    evidence: [...draft.evidence, ...additions],
    warnings: [...new Set([...draft.warnings, ...job.warnings])].slice(0, assessmentLimits.warnings),
  };
}
