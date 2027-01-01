import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { Document, ImageRun, Packer, Paragraph } from 'docx';
import { unzipSync } from 'fflate';
import { pdf, until } from './fixtures.mjs';

async function seed(page, { draft = true, warnings = [], targetPoints = 12 } = {}) {
  const created = await (await page.request.post('/api/documents', { data: { kind: 'Exam' } })).json();
  const url = '/api/documents/' + created.id;
  const question = {
    id: crypto.randomUUID(),
    prompt: 'Please name one feature of a map.',
    points: 6,
    lines: 2,
    answer: 'A compass rose indicates direction.',
    rubric: 'Give six points for a valid example.',
    citations: [],
  };
  const working = draft ? {
    title: 'Map skills exam',
    instructions: 'Complete both tasks.',
    teacherNotes: 'PRIVATE_GUIDE',
    warnings,
    evidence: [],
    sections: [{ id: crypto.randomUUID(), title: 'AFB I', instructions: '', questions: [
      question,
      { ...question, id: crypto.randomUUID(), prompt: 'Define scale.' },
    ] }],
  } : null;
  const settings = { ...created.settings, brief: { ...created.settings.brief, brief: 'Describe map features and explain scale.', totalPoints: targetPoints } };
  const saved = await page.request.patch(url, { data: { edit: created.edit, settings, draft: working } });
  expect(saved.ok()).toBe(true);
  await page.goto('/?document=' + created.id + '&view=' + (draft ? 'editor' : 'brief') + '&lang=en');
  return { url, question, working };
}

test('Plan source choice persists in English and German', async ({ page }) => {
  const { url } = await seed(page, { draft: false });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByLabel('Upload source files').setInputFiles({
    name: 'Climate notes.txt', mimeType: 'text/plain', buffer: Buffer.from('Climate describes long-term weather patterns.'),
  });
  await expect(page.getByText('Indexed', { exact: true })).toBeVisible();
  const english = page.getByLabel('Source use Climate notes.txt');
  await expect(english.locator('option')).toHaveText(['Use this content', 'Ignore']);
  await english.selectOption({ label: 'Ignore' });
  await expect.poll(async () => (await (await page.request.get(url)).json()).settings.sources).toEqual([]);
  await page.reload();
  await expect(page.getByLabel('Source use Climate notes.txt')).toHaveValue('');

  const documentId = new URL(page.url()).searchParams.get('document');
  await page.goto('/?document=' + documentId + '&view=brief&lang=de');
  const german = page.getByLabel('Verwendung der Quelle Climate notes.txt');
  await expect(german.locator('option')).toHaveText(['Diesen Inhalt nutzen', 'Ignorieren']);
  const remove = page.getByRole('button', { name: 'Aus Dokument entfernen Climate notes.txt' });
  await expect(remove.locator('studio-icon[name="trash"]')).toBeVisible();
  expect(await remove.evaluate((button) => {
    const select = button.parentElement.querySelector('select').getBoundingClientRect();
    const icon = button.getBoundingClientRect();
    return icon.left >= select.right && Math.abs(icon.top - select.top) < 2;
  })).toBe(true);
  await german.selectOption({ label: 'Diesen Inhalt nutzen' });
  await expect.poll(async () => (await (await page.request.get(url)).json()).settings.sources.map((item) => item.role)).toEqual(['content']);
  await remove.click();
  await expect.poll(async () => {
    const document = await (await page.request.get(url)).json();
    return [document.sources[0].archived, document.settings.sources.length];
  }).toEqual([true, 0]);
  await page.reload();
  await expect(page.getByLabel('Verwendung der Quelle Climate notes.txt')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test('individual question regeneration uses the sources chosen in its editor dropdown', async ({ page }) => {
  const { url } = await seed(page, { draft: false });
  await page.getByLabel('Upload source files').setInputFiles([
    { name: 'Weather.txt', mimeType: 'text/plain', buffer: Buffer.from('Weather describes current atmospheric conditions in a place.') },
    { name: 'Trade.txt', mimeType: 'text/plain', buffer: Buffer.from('Global trade connects producers and consumers across countries.') },
  ]);
  await expect(page.getByText('Indexed', { exact: true })).toHaveCount(2);
  const document = await (await page.request.get(url)).json();
  const question = {
    id: crypto.randomUUID(), prompt: 'Explain weather.', points: 6, lines: 3,
    answer: 'Current atmospheric conditions.', rubric: 'Six points for an explanation.', citations: [],
  };
  const draft = { title: 'Source exam', instructions: '', teacherNotes: '', warnings: [], evidence: [],
    sections: [{ id: crypto.randomUUID(), title: 'AFB I', instructions: '', questions: [question] }] };
  expect((await page.request.patch(url, { data: { edit: document.edit, settings: document.settings, draft } })).ok()).toBe(true);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?document=' + document.id + '&view=editor&lang=de');
  await expect(page.locator('.task-source-picker summary')).toContainText('+ Quelle verknüpfen');
  await expect(page.getByRole('button', { name: 'Antwort & Bewertung generieren' })).toBeVisible();
  await expect(page.locator('.teacher-fields h4')).toHaveText('Erwartungshorizont');
  await expect(page.locator('.teacher-only')).toHaveText('Nur für Lehrkraft');
  await expect(page.locator('.question-answer-line')).toHaveCount(1);
  await expect(page.locator('.teacher-fields')).toContainText('Erwartete Antworten');
  await expect(page.locator('.teacher-fields')).toContainText('Bewertungshinweis');
  await expect(page.locator('.task-source-picker')).toContainText('Weather.txt');
  await expect(page.locator('.task-source-picker')).toContainText('Trade.txt');
  await page.goto('/?document=' + document.id + '&view=editor&lang=en');
  await expect(page.locator('.question .evidence')).toHaveCount(0);
  await page.locator('.task-source-picker summary').click();
  const picker = page.locator('.task-source-picker');
  await expect(picker.locator('input[type="checkbox"]')).toHaveCount(2);
  await picker.getByLabel('Trade.txt').uncheck();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await page.setViewportSize({ width: 1440, height: 900 });
  expect(await page.locator('.question').first().evaluate((card) => {
    const source = card.querySelector('.task-source-picker summary').getBoundingClientRect();
    const settings = card.querySelector('.question-card-settings').getBoundingClientRect();
    const meta = card.querySelector('.question-card-meta').getBoundingClientRect();
    return source.left < settings.left && source.top >= meta.top && settings.top >= meta.top &&
      Math.abs(settings.right - card.getBoundingClientRect().right) <= 22;
  })).toBe(true);
  await picker.locator('summary').click();
  await page.getByRole('button', { name: 'Regenerate question' }).click();
  await expect.poll(async () => (await (await page.request.get(url + '/jobs')).json())[0]?.settings.sources.map((source) => source.id))
    .toEqual([document.sources.find((source) => source.name === 'Weather.txt').id]);
  expect((await (await page.request.get(url)).json()).settings.sources).toHaveLength(2);
});

test('shared question cards derive AFB and preserve question identity across sections', async ({ page }) => {
  const { url } = await seed(page);
  const document = await (await page.request.get(url)).json();
  const draft = structuredClone(document.draft);
  draft.sections[0].questions[0].prompt = 'Beschreiben Sie das Wetter.';
  draft.sections[0].questions[0].rubricRows = [
    { points: 3, text: 'Describes the atmosphere.' },
    { points: 3, text: 'Names current conditions.' },
  ];
  draft.sections[0].questions[1].prompt = 'Analysieren Sie das Klima.';
  draft.sections.push({ id: crypto.randomUUID(), title: 'AFB III: Bewertung', instructions: '', questions: [{
    id: crypto.randomUUID(), prompt: 'Bewerten Sie den Vorschlag.', points: 6, lines: 4,
    answer: 'A supported judgment.', rubric: 'Six points for justification.', citations: [],
  }] });
  expect((await page.request.patch(url, { data: { edit: document.edit, settings: document.settings, draft } })).ok()).toBe(true);
  await page.reload();
  const cards = page.locator('studio-question-card');
  await expect(cards).toHaveCount(3);
  await expect(cards.nth(0).locator('.derived-afb')).toContainText('AFB I');
  await expect(cards.nth(0).locator('.question-answer-line')).toHaveCount(1);
  await expect(cards.nth(0).locator('.question-scoring-line')).toHaveCount(2);
  await expect(cards.nth(1).locator('.derived-afb')).toContainText('AFB II');
  await expect(cards.nth(2).locator('.derived-afb')).toContainText('AFB III');
  const stem = cards.nth(0).locator('.question-card-task textarea');
  await stem.fill('Nenne zwei Beispiele.');
  await expect(cards.nth(0).locator('.derived-afb')).toHaveText('AFB I');
  await stem.fill('Zwei Beispiele?');
  await expect(cards.nth(0).getByText('Operator not recognized')).toBeVisible();
  await cards.nth(0).getByRole('button', { name: 'Discard' }).click();
  await cards.nth(0).getByLabel('Question title').fill('Weather and atmosphere');
  await cards.nth(0).getByRole('button', { name: 'Move question down' }).click();
  await expect(cards.nth(1).getByLabel('Question title')).toHaveValue('Weather and atmosphere');
  await cards.nth(1).locator('.question-move-menu summary').click();
  await cards.nth(1).locator('.question-move-menu button', { hasText: 'AFB III: Bewertung' }).click();
  await expect(cards.nth(2).getByLabel('Question title')).toHaveValue('Weather and atmosphere');
  await cards.nth(2).getByRole('button', { name: 'Save', exact: true }).click();
  await expect.poll(async () => (await (await page.request.get(url)).json()).draft.sections[1].questions.at(-1).id)
    .toBe(draft.sections[0].questions[0].id);
});

test('question title and section instructions save and discard independently', async ({ page }) => {
  const { url } = await seed(page);
  const card = page.locator('studio-question-card').first();
  const section = page.locator('.exam-section-card').first();
  await card.getByLabel('Question title').fill('High pressure and weather');
  await section.getByLabel('Instructions:').fill('Describe the weather terms.');
  expect((await (await page.request.get(url)).json()).draft.sections[0].questions[0].title).toBeUndefined();
  await expect(card.locator('.question-card')).toHaveClass(/question-card-dirty/);
  await card.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(card.locator('.question-card')).not.toHaveClass(/question-card-dirty/);
  await expect.poll(async () => (await (await page.request.get(url)).json()).draft.sections[0].questions[0].title)
    .toBe('High pressure and weather');
  await section.locator('.section-edit-footer').getByRole('button', { name: 'Save', exact: true }).click();
  await expect.poll(async () => (await (await page.request.get(url)).json()).draft.sections[0].instructions)
    .toBe('Describe the weather terms.');
  await page.reload();
  await expect(card.getByLabel('Question title')).toHaveValue('High pressure and weather');
  await expect(section.getByLabel('Instructions:')).toHaveValue('Describe the weather terms.');
  await section.getByLabel('Instructions:').fill('Temporary');
  await section.locator('.section-edit-footer').getByRole('button', { name: 'Discard' }).click();
  await expect(section.getByLabel('Instructions:')).toHaveValue('Describe the weather terms.');
});

test('question card task and key respond to available width', async ({ page }) => {
  await seed(page);
  const card = page.locator('studio-question-card').first();
  for (const [width, horizontal] of [[1440, true], [1024, false], [768, false], [390, false]]) {
    await page.setViewportSize({ width, height: 900 });
    const positions = await card.evaluate((element) => {
      const task = element.querySelector('.question-card-task').getBoundingClientRect();
      const key = element.querySelector('.question-card-key').getBoundingClientRect();
      const prompt = element.querySelector('.question-card-task textarea').getBoundingClientRect();
      return { taskTop: task.top, keyTop: key.top, promptBottom: prompt.bottom, keyBottom: key.bottom };
    });
    expect(Math.abs(positions.taskTop - positions.keyTop) < 2, `layout at ${width}`).toBe(horizontal);
    if (horizontal) expect(Math.abs(positions.promptBottom - positions.keyBottom), `textarea height at ${width}`).toBeLessThan(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `overflow at ${width}`).toBeLessThanOrEqual(width);
  }
});

test('rejecting a proposal removes it, while accepting regeneration updates the question and key', async ({ page }) => {
  const { url, question } = await seed(page);
  const regenerate = page.locator('.question').first().getByRole('button', { name: 'Regenerate question' });
  await regenerate.click();
  await page.getByRole('button', { name: 'Preview regenerated question' }).click();
  const rejectedId = (await (await page.request.get(url + '/jobs')).json())[0].id;
  await page.getByRole('button', { name: 'Reject', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Preview regenerated question' })).toHaveCount(0);
  expect((await (await page.request.get(url + '/jobs/' + rejectedId)).json()).preview).toBeUndefined();
  expect((await (await page.request.get(url)).json()).draft.sections[0].questions[0]).toEqual(question);

  await regenerate.click();
  await page.getByRole('button', { name: 'Preview regenerated question' }).click();
  const acceptedId = (await (await page.request.get(url + '/jobs')).json())[0].id;
  const proposal = (await (await page.request.get(url + '/jobs/' + acceptedId)).json()).preview;
  await page.getByRole('button', { name: 'Replace question' }).click();
  await expect.poll(async () => (await (await page.request.get(url)).json()).draft.sections[0].questions[0].prompt)
    .not.toBe(question.prompt);
  const current = (await (await page.request.get(url)).json()).draft.sections[0].questions[0];
  expect(current).toMatchObject({ id: question.id, prompt: proposal.prompt, answer: proposal.answer, rubric: proposal.rubric, points: question.points });
  await expect.poll(async () => (await (await page.request.get(url + '/jobs/' + acceptedId)).json()).preview).toBeUndefined();
});

test('task-scoped suggestions preview and apply only the requested fields', async ({ page }) => {
  const { url, question, working } = await seed(page, { warnings: ['Task 1: Clarify the scoring criterion.'] });
  await page.getByRole('button', { name: 'Fix with AI' }).click();
  await page.getByRole('button', { name: 'Preview rubric fix' }).click();
  await expect(page.locator('.note-form')).toContainText(question.answer);
  await page.getByRole('radio', { name: 'Schülerblatt (Exam)' }).check();
  await expect(page.locator('.note-form')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Preview rubric fix' })).toHaveCount(0);
  await page.getByRole('radio', { name: 'Combined Prep' }).check();
  await page.getByRole('button', { name: 'Apply task edit' }).click();
  await expect(page.getByLabel('Scoring note').first()).not.toHaveValue('');
  await expect.poll(async () => {
    const draft = (await (await page.request.get(url)).json()).draft;
    return draft.sections[0].questions[0].rubricRows?.length;
  }).toBe(1);
  let [edited, untouched] = (await (await page.request.get(url)).json()).draft.sections[0].questions;
  expect(edited).toMatchObject({ id: question.id, prompt: question.prompt, answer: question.answer, points: 6, lines: 2 });
  expect(untouched).toEqual(working.sections[0].questions[1]);

  await expect(page.getByRole('button', { name: 'Simplify task wording' })).toHaveCount(0);
});

test('legacy point scales follow the editor and teacher export', async ({ page }) => {
  const { url, working } = await seed(page);
  const doc = await (await page.request.get(url)).json();
  Object.assign(working.sections[0].questions[0], { points: 5, rubric: '1 Punkt: richtig. 0 Punkte: falsch.' });
  expect((await page.request.patch(url, { data: { edit: doc.edit, settings: doc.settings, draft: working } })).ok()).toBe(true);
  await page.reload();
  const first = page.locator('.question').first();
  const guidance = first.getByLabel('Scoring note');
  await expect(guidance).toHaveValue('5 Punkte: richtig. 0 Punkte: falsch.');
  await first.getByLabel('Points', { exact: true }).fill('7');
  await expect(guidance).toHaveValue('7 Punkte: richtig. 0 Punkte: falsch.');
  await first.getByRole('button', { name: 'Save', exact: true }).click();
  await expect.poll(async () => (await (await page.request.get(url)).json()).draft.sections[0].questions[0].rubric)
    .toBe('7 Punkte: richtig. 0 Punkte: falsch.');
  await page.reload();
  await expect(guidance).toHaveValue('7 Punkte: richtig. 0 Punkte: falsch.');
  expect(await (await page.request.get(url + '/export?copy=teacher&format=print')).text()).toContain('7 Punkte: richtig.');
});

test('AI creates point-matched answer and scoring without criterion controls', async ({ page }) => {
  const { url, question } = await seed(page);
  const first = page.locator('.question').first();
  await first.getByLabel('Points', { exact: true }).fill('7');
  await first.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(first.getByRole('button', { name: 'Add rubric criterion' })).toHaveCount(0);
  const heading = first.locator('.teacher-key-heading');
  const generate = heading.getByRole('button', { name: 'Generate answer & scoring' });
  await expect(generate).toBeVisible();
  expect(await heading.evaluate((row) => row.querySelector('button').getBoundingClientRect().right <= row.getBoundingClientRect().right)).toBe(true);
  await generate.click();
  const previewRubric = page.getByRole('button', { name: 'Preview rubric fix' });
  await expect(previewRubric).toBeVisible();
  expect((await previewRubric.boundingBox()).y).toBeGreaterThan((await first.boundingBox()).y);
  await previewRubric.click();
  await expect(page.locator('.note-form')).toContainText('7');
  await page.getByRole('button', { name: 'Apply task edit' }).click();
  await expect.poll(async () => {
    const doc = await (await page.request.get(url)).json();
    return doc.draft.sections[0].questions[0].rubricRows;
  }).toEqual([expect.objectContaining({ points: 7 })]);
  await expect(first.locator('.question-answer-line')).toHaveCount(1);
  await expect(first.locator('.question-scoring-line')).toHaveCount(1);
  await expect(first.getByLabel('Scoring note')).not.toHaveValue('');
  const teacher = await page.request.get(url + '/export?copy=teacher&format=print');
  const student = await page.request.get(url + '/export?copy=student&format=print');
  expect(await teacher.text()).toContain('7');
  expect(await student.text()).not.toContain(question.answer);
});

test('generation honors the selected deliverables and citation setting', async ({ page }) => {
  const { url } = await seed(page, { draft: false });
  await page.getByLabel('Upload source files').setInputFiles({
    name: 'Map notes.txt', mimeType: 'text/plain', buffer: Buffer.from('A map includes a title, a compass rose, a scale and a legend.'),
  });
  await expect(page.getByText('Indexed', { exact: true })).toBeVisible();
  await page.getByLabel('Source-grounded citations per expected-answer bullet').uncheck();
  await page.getByLabel('Teacher Erwartungshorizont with point breakdown').uncheck();
  await expect(page.getByLabel('Student exam sheet (clean tasks + materials)')).toBeDisabled();
  await page.getByRole('button', { name: 'Generate exam draft', exact: true }).click();
  const job = await until(async () => {
    const [latest] = await (await page.request.get(url + '/jobs')).json();
    return ['succeeded', 'failed'].includes(latest?.stage) ? latest : undefined;
  });
  expect(job.stage, job.error).toBe('succeeded');
  const doc = await (await page.request.get(url)).json();
  expect(doc.settings.inclusions).toMatchObject({ student: true, teacher: false, citations: false });
  const tasks = doc.draft.sections.flatMap((section) => section.questions);
  expect(tasks.length).toBeGreaterThan(0);
  for (const task of tasks) {
    expect(task).toMatchObject({ answer: '', rubric: '', citations: [] });
  }
  expect((await page.request.get(url + '/export?copy=teacher&format=docx')).status()).toBe(400);
});

test('student package keeps the original illustrated stimulus byte for byte', async ({ page }) => {
  const { url } = await seed(page);
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aX1sAAAAASUVORK5CYII=', 'base64');
  const scannedMap = pdf();
  const original = await Packer.toBuffer(new Document({ sections: [{ children: [
    new Paragraph('Figure 1. Compass rose map legend.'),
    new Paragraph({ children: [new ImageRun({ data: png, type: 'png', transformation: { width: 40, height: 40 } })] }),
  ] }] }));
  await page.getByRole('tab', { name: 'Plan', exact: true }).click();
  await page.getByLabel('Upload source files').setInputFiles([
    { name: 'Map.docx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', buffer: original },
    { name: 'Scanned map.pdf', mimeType: 'application/pdf', buffer: scannedMap },
    { name: 'Private key.txt', mimeType: 'text/plain', buffer: Buffer.from('PRIVATE_SOURCE') },
  ]);
  await expect(page.getByText('Indexed', { exact: true })).toHaveCount(2);
  await expect.poll(async () => (await (await page.request.get(url)).json()).settings.sources.length).toBe(3);
  const uploaded = await (await page.request.get(url)).json();
  const legacyRoles = new Map([
    ['Map.docx', 'stimulus'],
    ['Scanned map.pdf', 'stimulus'],
    ['Private key.txt', 'answerKey'],
  ]);
  const sources = uploaded.settings.sources.map((source) => ({
    ...source,
    role: legacyRoles.get(uploaded.sources.find((item) => item.id === source.id)?.name) ?? source.role,
  }));
  expect((await page.request.patch(url, { data: { edit: uploaded.edit, settings: { ...uploaded.settings, sources }, draft: uploaded.draft } })).ok()).toBe(true);
  await page.reload();
  await page.getByRole('tab', { name: 'Editor', exact: true }).click();
  const download = page.waitForEvent('download');
  await page.locator('.exam-export-menu > summary').click();
  await page.getByRole('button', { name: 'Student paper (Schülerblatt)' }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe('classroom-studio-student.zip');
  const files = unzipSync(await readFile(await file.path()));
  expect(Object.keys(files).sort()).toEqual(['materials/M1.docx', 'materials/M2.pdf', 'student-paper.docx']);
  expect(Buffer.from(files['materials/M1.docx'])).toEqual(original);
  expect(Buffer.from(files['materials/M2.pdf'])).toEqual(scannedMap);
  const paper = unzipSync(files['student-paper.docx']);
  expect(Buffer.from(paper['word/document.xml']).toString()).not.toContain('PRIVATE_SOURCE');
  expect((await page.request.get(url + '/export?copy=teacher&format=package')).status()).toBe(400);
});

test('exam plan and editor replace legacy grading copy and keep the compact workflow', async ({ page }, info) => {
  const { url } = await seed(page);
  const oldPlan = 'Du bist ein erfahrener Gymnasiallehrer und Abiturprüfer. Die eingereichte Schülerantwort ist zu bewerten. ### Eingabedaten';
  const doc = await (await page.request.get(url)).json();
  const task = doc.draft.sections[0].questions[0];
  const saved = await page.request.patch(url, { data: {
    edit: doc.edit,
    settings: { ...doc.settings, brief: { ...doc.settings.brief, brief: oldPlan, grade: 'Grade 5', language: 'de', duration: 240 } },
    draft: {
      ...doc.draft,
      title: 'Abiturprüfung zur Stadtentwicklung und Gentrifizierung in europäischen Metropolen: Untersuchungsraum Berlin-Neukölln',
      instructions: task.prompt,
      warnings: ['Teilaufgabe 1: Der Schüler hat die Phasen gut beschrieben.'],
    },
  } });
  expect(saved.ok()).toBe(true);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.reload();
  await expect(page.locator('.document-header h1')).toBeVisible();
  expect(await page.locator('.document-header h1').evaluate((heading) => heading.offsetHeight / parseFloat(getComputedStyle(heading).lineHeight))).toBeLessThanOrEqual(2.1);
  await expect(page.locator('.document-header-actions > .document-action, .document-header-actions > details > summary')).toHaveCount(4);
  await expect(page.getByRole('button', { name: 'Simpler wording', exact: true })).toHaveCount(0);
  await expect(page.getByLabel('General student instructions (Bearbeitungshinweise)')).toHaveValue(/^Bearbeitungszeit: 240 Minuten/);
  const overviewPoints = page.locator('.draft-totals .assigned-points');
  await expect(overviewPoints).toHaveText('12/12');
  expect(await overviewPoints.evaluate((element) =>
    element.scrollWidth <= element.clientWidth &&
    element.getBoundingClientRect().height <= parseFloat(getComputedStyle(element).lineHeight) + 1,
  )).toBe(true);

  const editorCard = page.locator('.editor-head');
  expect(await page.locator('#editor-summary').evaluate((rail) => {
    const header = document.querySelector('.editor-head').getBoundingClientRect();
    const sidebar = rail.getBoundingClientRect();
    return sidebar.left > header.right && Math.abs(sidebar.top - header.top) <= 2;
  })).toBe(true);
  expect(await editorCard.evaluate((card) => {
    const rect = (selector) => card.querySelector(selector).getBoundingClientRect();
    const intro = rect('.editor-intro');
    const versions = rect('.editor-snapshot-actions');
    const views = rect('.exam-segments');
    const instructions = rect('.editor-instructions textarea');
    return {
      versionsBesideTitle: versions.left >= intro.right && Math.abs(versions.top - intro.top) <= 1,
      instructionsFullWidth: Math.abs(instructions.left - views.left) <= 1 &&
        Math.abs(instructions.right - versions.right) <= 1 &&
        instructions.top > views.bottom,
    };
  })).toEqual({ versionsBesideTitle: true, instructionsFullWidth: true });
  const editorActions = editorCard.locator('.editor-snapshot-actions button');
  await expect(editorActions).toHaveCount(2);
  expect(await editorActions.evaluateAll((buttons) => buttons.every((button) =>
    button.getAttribute('data-size') === 'sm' && button.querySelector('studio-icon') && button.textContent.trim(),
  ))).toBe(true);
  await editorCard.screenshot({ path: info.outputPath('editor-controls.png'), animations: 'disabled' });
  const checks = page.locator('#draft-review-notes');
  expect(await checks.evaluate((banner) => {
    const heading = banner.querySelector('h3').getBoundingClientRect();
    const acknowledgement = banner.querySelector('.exam-acknowledgement').getBoundingClientRect();
    const description = banner.querySelector('p').getBoundingClientRect();
    return acknowledgement.left >= heading.right &&
      acknowledgement.top < heading.bottom &&
      description.top >= Math.max(heading.bottom, acknowledgement.bottom);
  })).toBe(true);
  await expect(checks).not.toContainText('Der Schüler');
  await expect(checks.getByRole('button', { name: 'Locate in Task 1' })).toBeVisible();
  await checks.getByRole('button', { name: 'Locate in Task 1' }).click();
  await expect(page.locator('.question').first()).toBeFocused();
  await expect(page.getByRole('button', { name: 'Approve exam' })).toBeDisabled();
  await checks.getByLabel(/Acknowledge checks/).check();
  await expect(page.getByRole('button', { name: 'Approve exam' })).toBeEnabled();

  await page.locator('.exam-export-menu > summary').click();
  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Combined PDF' }).click();
  const popup = await popupPromise;
  await expect(popup.locator('.copy')).toHaveText(['Schülerfassung', 'Lehrkraftfassung']);
  await expect(popup.locator('.teacher-print-copy')).toContainText('PRIVATE_GUIDE');
  await popup.close();

  await page.getByRole('tab', { name: 'Plan', exact: true }).click();
  const plan = page.getByRole('tabpanel', { name: 'Plan', exact: true });
  const sequence = plan.getByLabel('Mandatory task sequence (Aufgabenstellung)');
  await expect(sequence).toHaveValue('');
  await expect(sequence).toHaveAttribute('placeholder', /Berlin-Neukölln/);
  await expect(plan.getByLabel('Document type', { exact: true })).toHaveCount(0);
  await expect(plan.getByLabel('Topics', { exact: true })).toHaveCount(0);
  await expect(plan.getByRole('button', { name: 'Paste notes' })).toBeHidden();
  await expect(plan.getByRole('button', { name: 'Generate exam draft' })).toBeDisabled();

  await plan.getByRole('button', { name: 'Edit plan', exact: true }).click();
  await plan.getByRole('button', { name: 'Abitur · 80 points · 240 min' }).click();
  await expect(sequence).toHaveValue(/Teilaufgabe 3/);
  await expect(plan.locator('.exam-afb-grid')).toContainText('35 pts');
  await plan.getByRole('button', { name: 'Save plan', exact: true }).click();
  await expect(page.locator('.document-header .metadata')).toContainText('Abitur (Q-Phase)');
  await plan.getByLabel('Upload source files').setInputFiles({
    name: 'Berlin map.txt', mimeType: 'text/plain', buffer: Buffer.from('Berlin-Neukoelln is in the southeast of central Berlin.'),
  });
  await expect(plan.getByText('Indexed', { exact: true })).toBeVisible();
  await plan.getByLabel('Source use Berlin map.txt').selectOption({ label: 'Ignore' });
  await expect(plan.getByLabel('Source use Berlin map.txt')).toHaveValue('');
  await plan.getByLabel('Source use Berlin map.txt').selectOption({ label: 'Use this content' });
  await expect(plan.getByRole('button', { name: 'Generate exam draft' })).toBeEnabled();
  await expect(page.getByRole('button', { name: 'Open exam editor →' })).toHaveCount(0);
});

test('document header stays mounted without a document refetch across keyboard and URL tab changes', async ({ page }, info) => {
  const { url } = await seed(page, { warnings: ['Task 1: Clarify the scoring criterion.'] });
  const doc = await (await page.request.get(url)).json();
  const saved = await page.request.patch(url, { data: {
    edit: doc.edit,
    settings: { ...doc.settings, brief: { ...doc.settings.brief, kind: 'Custom', grade: 'Grade 5', subject: 'Geography', language: 'de', totalPoints: 80 } },
    draft: {
      ...doc.draft,
      title: 'Abiturprüfung: Stadtentwicklung und Gentrifizierung in europäischen Metropolen',
      sections: doc.draft.sections.map((section) => ({
        ...section,
        questions: section.questions.map((task) => ({ ...task, points: 40 })),
      })),
    },
  } });
  expect(saved.ok()).toBe(true);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/?document=' + doc.id + '&view=editor&lang=de');
  const header = page.locator('.document-header');
  const navigation = page.getByRole('navigation', { name: 'Dokumentbereiche', exact: true });
  const actions = header.locator('.document-header-actions > .document-action, .document-header-actions > details > summary');
  const approve = header.getByRole('button', { name: 'Dokument freigeben', exact: true });
  await expect(header.locator('.metadata')).toContainText('Eigener Typ · Deutsch · Geographie · Abitur (Q-Phase) · 80 Punkte');
  await expect(approve).toBeDisabled();
  await expect(actions).toHaveCount(4);
  const iconActions = header.locator('.document-action[data-size="icon"]');
  await expect(iconActions).toHaveCount(3);
  const iconLabels = await iconActions.evaluateAll((nodes) => nodes.map((node) => ({
    label: node.getAttribute('aria-label'),
    tooltip: node.getAttribute('title'),
    text: node.textContent.trim(),
    icons: node.querySelectorAll('studio-icon').length,
  })));
  expect(iconLabels).toEqual(['Erstellungsprotokoll', 'Dokumentationen', 'Exportieren'].map((label) => ({
    label, tooltip: label, text: '', icons: 1,
  })));
  await page.evaluate(() => document.fonts.ready);
  for (const width of [1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await header.evaluate((element) => {
      const title = element.querySelector('h1');
      const badge = element.querySelector('.metadata studio-status-badge');
      const metadata = element.querySelector('.document-header-metadata');
      const actionGroup = element.querySelector('.document-header-actions');
      const titleStyle = getComputedStyle(title);
      return {
        fullTitle: title.scrollHeight <= title.clientHeight && title.scrollWidth <= title.clientWidth,
        fullWidth: Math.abs(element.querySelector('.document-title-row').getBoundingClientRect().width - element.getBoundingClientRect().width) <= 1,
        unclamped: titleStyle.overflow === 'visible' && titleStyle.textOverflow !== 'ellipsis' &&
          titleStyle.webkitLineClamp === 'none' && titleStyle.whiteSpace !== 'nowrap',
        metadataInline: metadata.getBoundingClientRect().left >= badge.getBoundingClientRect().right,
        secondRow: actionGroup.getBoundingClientRect().top >= title.getBoundingClientRect().bottom,
      };
    })).toEqual({ fullTitle: true, fullWidth: true, unclamped: true, metadataInline: true, secondRow: true });
    const dimensions = await actions.evaluateAll((nodes) => nodes.map((node) => {
      const style = getComputedStyle(node);
      const rect = node.getBoundingClientRect();
      return [
        Math.round(rect.top + rect.height / 2), Math.round(rect.height), Math.round(rect.width),
        style.paddingBlock, style.fontSize, style.fontWeight, style.borderTopWidth,
        style.borderRadius, style.columnGap, getComputedStyle(node.querySelector('studio-icon')).width,
      ];
    }));
    expect(dimensions.slice(0, 3)).toEqual(Array(3).fill(dimensions[0]));
    expect(dimensions[0][1]).toBe(dimensions[0][2]);
    expect(dimensions[3][1]).toBe(dimensions[0][1]);
    expect(dimensions[3][0]).toBe(dimensions[0][0]);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(navigation.getByRole('button')).toHaveCount(0);

  await header.screenshot({ path: info.outputPath('document-header.png'), animations: 'disabled' });
  const persistentNodes = await header.locator('h1, .metadata, .document-action').elementHandles();
  const calls = [];
  page.on('request', (request) => {
    const path = new URL(request.url()).pathname;
    if (request.method() === 'GET' && (path === url || path === url + '/versions')) calls.push(path);
  });
  await navigation.getByRole('tab', { name: 'Plan', exact: true }).click();
  await expect(navigation.getByRole('tab', { name: 'Plan', exact: true })).toHaveAttribute('aria-selected', 'true');
  await navigation.getByRole('tab', { name: 'Plan', exact: true }).press('End');
  await expect(navigation.getByRole('tab', { name: 'Verlauf', exact: true })).toBeFocused();
  await page.evaluate(() => {
    const target = new URL(location.href);
    target.searchParams.set('view', 'editor');
    history.pushState(null, '', target);
    window.dispatchEvent(new PopStateEvent('popstate'));
  });
  await expect(navigation.getByRole('tab', { name: 'Bearbeiten', exact: true })).toHaveAttribute('aria-selected', 'true');
  await page.locator('#draft-review-notes').getByRole('checkbox').check();
  await expect(approve).toBeEnabled();
  await navigation.getByRole('tab', { name: 'Verlauf', exact: true }).click();
  await expect(approve).toBeEnabled();
  expect(await page.evaluate((nodes) => {
    const current = [...document.querySelectorAll('.document-header h1, .document-header .metadata, .document-header .document-action')];
    return nodes.length === current.length && nodes.every((node, index) => node === current[index]);
  }, persistentNodes)).toBe(true);
  expect(calls).toEqual([]);

  await approve.click();
  await expect(header.getByRole('button', { name: 'Freigegeben', exact: true })).toBeDisabled();
});

test('a point shortfall is visible before approval and clears when the points match', async ({ page }) => {
  await seed(page, { targetPoints: 50 });
  const checks = page.locator('#draft-review-notes');
  const approval = page.getByRole('button', { name: 'Approve exam', exact: true });
  await expect(checks).toContainText('Missing points: 38 (12/50 assigned).');
  await expect(checks.getByRole('checkbox')).toHaveCount(0);
  await expect(approval).toBeDisabled();

  const taskPoints = page.locator('.question').first().getByRole('spinbutton', { name: 'Points', exact: true });
  await taskPoints.fill('45');
  await page.locator('.question').first().getByRole('button', { name: 'Save', exact: true }).click();
  await expect(checks).toContainText('Points above target: 1 (51/50 assigned).');
  await expect(approval).toBeDisabled();
  await taskPoints.fill('44');
  await page.locator('.question').first().getByRole('button', { name: 'Save', exact: true }).click();
  await expect(checks).toHaveCount(0);
  await expect(approval).toBeEnabled();
});

test('review actions follow the original task after a move and reload', async ({ page }) => {
  const { url, question } = await seed(page, { warnings: ['Task 1: Clarify the scoring criterion.'] });
  await page.getByRole('button', { name: 'Move question down' }).first().click();
  await page.locator('.question').nth(1).getByRole('button', { name: 'Save', exact: true }).click();
  const locate = page.getByRole('button', { name: 'Locate in Task 2' });
  await locate.click();
  await expect(page.locator('#task-' + question.id)).toBeFocused();
  await expect.poll(async () => (await (await page.request.get(url)).json()).draft.warnings[0]).toMatch(/^Task 2:/);
  await page.reload();
  await expect(locate).toBeVisible();
  const request = page.waitForRequest((req) => req.method() === 'POST' && req.url().endsWith(url + '/jobs'));
  await page.getByRole('button', { name: 'Fix with AI' }).click();
  expect((await request).postDataJSON().settings.questionId).toBe(question.id);
});

test('removing a flagged task never redirects its actions to the next task', async ({ page }) => {
  await seed(page, { warnings: ['Task 1: Clarify the scoring criterion.'] });
  const checks = page.locator('#draft-review-notes');
  await expect(checks.getByRole('button', { name: 'Fix with AI' })).toBeVisible();
  await page.getByRole('button', { name: 'Remove question' }).first().click();
  await expect(page.locator('.question')).toHaveCount(1);
  await expect(checks.getByRole('button', { name: /Locate in Task|Fix with AI/ })).toHaveCount(0);
  await expect(checks.getByRole('button', { name: 'Dismiss' })).toBeVisible();
});

test('each single output has matching fields and print preview', async ({ page }) => {
  const { url } = await seed(page);
  for (const copy of ['teacher', 'student']) {
    const doc = await (await page.request.get(url)).json();
    const teacher = copy === 'teacher';
    doc.settings.inclusions = { student: !teacher, teacher, alternatives: teacher, citations: false };
    const saved = await page.request.patch(url, { data: { edit: doc.edit, draft: doc.draft, settings: doc.settings } });
    expect(saved.ok()).toBe(true);
    await page.reload();
    await expect(page.locator('.question')).toHaveCount(2);
    await expect(page.locator('.exam-segments')).toHaveCount(0);
    await expect(page.locator('.teacher-fields')).toHaveCount(teacher ? 2 : 0);
    const preview = page.waitForRequest((req) => req.url().includes('/export?'));
    await page.getByRole('button', { name: 'Preview print layout' }).click();
    expect(new URL((await preview).url()).searchParams.get('copy')).toBe(copy);
    await expect(page.getByRole('dialog', { name: 'Preview the ' + copy + ' copy' })).toBeVisible();
    await page.keyboard.press('Escape');
  }
});

test('dismissing the final check clears the acknowledgement control on phones', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await seed(page, { warnings: ['Task 1: Check scale.', 'Task 2: Check scoring.'] });
  const checks = page.locator('#draft-review-notes');
  const dismiss = checks.getByRole('button', { name: 'Dismiss', exact: true }).first();
  const approval = page.locator('.ready-action');
  await expect(dismiss).toBeVisible();
  expect((await dismiss.boundingBox()).height).toBeGreaterThanOrEqual(44);
  await dismiss.click();
  await checks.getByRole('checkbox').check();
  await expect(approval).toBeEnabled();
  await checks.getByRole('checkbox').uncheck();
  await expect(approval).toBeDisabled();
  await dismiss.click();
  await expect(checks.getByRole('checkbox')).toHaveCount(0);
  await expect(approval).toBeEnabled();
});

test('header menus close on switching, escape and outside click', async ({ page }) => {
  await seed(page);
  const actions = page.locator('.document-header summary').first();
  await expect(page.locator('.exam-segments input[data-slot=radio]')).toHaveCount(3);
  await expect(page.locator('.editor-head').getByLabel('Document title')).toHaveCount(0);
  await expect(page.getByLabel('Active task')).toHaveCount(0);
  await expect(page.getByText('Saved task sequence', { exact: true })).toHaveCount(0);
  const combined = page.getByRole('radio', { name: 'Combined Prep' });
  await combined.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.teacher-fields')).toHaveCount(0);
  await page.keyboard.press('ArrowLeft');
  await expect(combined).toBeChecked();
  const exportTrigger = page.locator('.exam-export-menu summary');
  await actions.click();
  await exportTrigger.click();
  await expect(page.locator('.document-header details[open]')).toHaveCount(1);
  await expect(page.locator('.exam-export-menu[open]')).toBeVisible();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Escape');
  await expect(exportTrigger).toBeFocused();
  await expect(page.locator('.document-header details[open]')).toHaveCount(0);
  await actions.click();
  await page.locator('.document-header h1').click();
  await expect(page.locator('.document-header details[open]')).toHaveCount(0);
});

test('a lost task response reuses the request key only for the same draft edit', async ({ page }) => {
  const { url } = await seed(page, { warnings: ['Task 1: Clarify scoring.'] });
  const attempts = [];
  await page.route('**' + url + '/jobs', async (route) => {
    const request = route.request();
    attempts.push({ ...request.postDataJSON(), key: request.headers()['idempotency-key'] });
    if (attempts.length === 2) return route.fulfill({ status: 503, json: { message: 'Unavailable' } });
    if (attempts.length === 4) return route.fulfill({ status: 409, json: { message: 'Conflict' } });
    await route.abort('failed');
  });
  const fix = page.getByRole('button', { name: 'Fix with AI' });
  async function submit() {
    const count = attempts.length;
    await fix.click();
    await expect.poll(() => attempts.length).toBe(count + 1);
    await expect(fix).toBeEnabled();
  }
  await submit();
  await submit();
  await submit();
  await page.locator('.question textarea').first().fill('Describe the map scale.');
  await page.locator('.question').first().getByRole('button', { name: 'Save', exact: true }).click();
  await submit();
  await submit();
  const [original, retry, afterServerFailure, edited, afterConflict] = attempts;
  expect(original.key).toBeTruthy();
  expect(retry).toEqual(original);
  expect(afterServerFailure).toEqual(original);
  expect(edited.settings).toEqual(original.settings);
  expect(edited.edit).toBeGreaterThan(original.edit);
  expect(edited.key).not.toBe(original.key);
  expect(afterConflict.edit).toBe(edited.edit);
  expect(afterConflict.key).not.toBe(edited.key);
});

test('a stale wording preview preserves intervening edits and does not save a version', async ({ page }) => {
  const { url, question } = await seed(page);
  const job = {
    id: crypto.randomUUID(),
    stage: 'succeeded',
    settings: { taskEdit: 'wording', questionId: question.id },
    hasPreview: true,
    taskBase: question,
    preview: { ...question, prompt: 'Proposed wording' },
    evidence: [],
    warnings: [],
  };
  const activity = await (await page.request.get(url + '/activity')).json();
  await page.route('**' + url + '/activity', (route) => route.fulfill({ json: { ...activity, jobs: [job] } }));
  await page.route('**' + url + '/jobs/' + job.id, (route) => route.fulfill({ json: job }));
  await page.route('**' + url + '/jobs/' + job.id + '/preview', (route) => route.fulfill({ status: 204, body: '' }));
  await page.reload();
  await page.getByRole('button', { name: 'Preview task wording' }).click();
  await expect(page.locator('.note-form')).toContainText(job.preview.prompt);
  const prompt = page.locator('.question textarea').first();
  await prompt.fill('New teacher wording');
  await page.locator('.question').first().getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByRole('button', { name: 'Apply task edit' }).click();
  await expect(page.getByText('This task changed. Run the task edit again before applying it.')).toBeVisible();
  await expect(prompt).toHaveValue('New teacher wording');
  await expect(page.locator('.note-form')).toBeVisible();
  expect(await (await page.request.get(url + '/versions')).json()).toEqual([]);

  await prompt.fill(question.prompt);
  await page.locator('.question').first().getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByRole('button', { name: 'Apply task edit' }).click();
  await expect(prompt).toHaveValue(job.preview.prompt);
  await expect(page.locator('.note-form')).toHaveCount(0);
});

test('failed local saves preserve question and section discard and retry', async ({ page }) => {
  const { url, question, working } = await seed(page);
  let fail = true;
  await page.route('**' + url, route => route.request().method() === 'PATCH' && fail
    ? route.fulfill({ status: 503, json: { message: 'Save unavailable' } })
    : route.continue());
  const card = page.locator('.question-card').first();
  const section = page.locator('.exam-section-card').first();
  for (const [field, footer, original] of [
    [card.locator('.question-card-task textarea'), card.locator('footer'), question.prompt],
    [section.locator('.section-instructions textarea'), section.locator('.section-edit-footer'), working.sections[0].instructions],
  ]) {
    fail = true;
    await field.fill('Temporary');
    await expect(page.locator('studio-save-indicator')).toHaveCount(0);
    await footer.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(footer.getByRole('button', { name: 'Retry' })).toBeVisible();
    await footer.getByRole('button', { name: 'Discard' }).click();
    await expect(field).toHaveValue(original);
    await field.fill('Keep this edit');
    await footer.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(footer.getByRole('button', { name: 'Retry' })).toBeVisible();
    fail = false;
    await footer.getByRole('button', { name: 'Retry' }).click();
    await expect(footer).toHaveCount(0);
    await page.reload();
    await expect(field).toHaveValue('Keep this edit');
  }
});
