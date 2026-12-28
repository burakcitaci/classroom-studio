export async function seedExam(page, includeSecond = false, classId, title = 'Arithmetic') {
  const doc = await (
    await page.request.post('/api/documents', {
      data: { kind: 'Exam', ...(classId ? { context: { classId, lessonId: null } } : {}) },
    })
  ).json();
  const path = '/api/documents/' + doc.id;
  const draft = {
    title,
    instructions: '',
    warnings: [],
    teacherNotes: '',
    evidence: [],
    sections: [
      {
        id: crypto.randomUUID(),
        title: 'Math',
        instructions: '',
        questions: [
          {
            id: crypto.randomUUID(),
            prompt: '6 × 7?',
            points: 10,
            lines: 1,
            answer: '42',
            rubric: 'Correct result',
            citations: [],
          },
        ],
      },
    ],
  };
  if (includeSecond) {
    draft.sections[0].questions.push({
      id: crypto.randomUUID(),
      prompt: '2 × 4?',
      points: 5,
      lines: 1,
      answer: '8',
      rubric: 'Correct result',
      citations: [],
    });
  }
  const { edit } = await (
    await page.request.patch(path, { data: { edit: doc.edit, settings: doc.settings, draft } })
  ).json();
  return { doc, path, draft, edit };
}
