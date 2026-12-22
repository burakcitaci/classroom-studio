import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { Document, ImageRun, Packer, Paragraph } from 'docx';
import { unzipSync } from 'fflate';
import { pdf } from './fixtures.mjs';

async function seed(page, { draft = true, warnings = [] } = {}) {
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
  const settings = { ...created.settings, brief: { ...created.settings.brief, brief: 'Describe map features and explain scale.', totalPoints: 12 } };
  const saved = await page.request.patch(url, { data: { edit: created.edit, settings, draft: working } });
  expect(saved.ok()).toBe(true);
  await page.goto('/?document=' + created.id + '&view=' + (draft ? 'editor' : 'brief') + '&lang=en');
  return { url, question, working };
}

test('task-scoped suggestions preview and apply only the requested fields', async ({ page }) => {
  const { url, question, working } = await seed(page, { warnings: ['Task 1: Clarify the scoring criterion.'] });
  await page.getByRole('button', { name: 'Fix with AI' }).click();
  await page.getByRole('button', { name: 'Preview rubric fix' }).click();
  await page.getByRole('button', { name: 'Apply task edit' }).click();
  await expect(page.getByLabel('Expected answer criterion')).not.toHaveValue('');
  await expect.poll(async () => {
    const draft = (await (await page.request.get(url)).json()).draft;
    return draft.sections[0].questions[0].rubricRows?.length;
  }).toBe(1);
  let [edited, untouched] = (await (await page.request.get(url)).json()).draft.sections[0].questions;
  expect(edited).toMatchObject({ id: question.id, prompt: question.prompt, answer: question.answer, points: 6, lines: 2 });
  expect(untouched).toEqual(working.sections[0].questions[1]);

  await page.getByRole('button', { name: 'Simplify task wording' }).click();
  await page.getByRole('button', { name: 'Preview task wording' }).click();
  await page.getByRole('button', { name: 'Apply task edit' }).click();
  await expect.poll(async () => {
    const draft = (await (await page.request.get(url)).json()).draft;
    return draft.sections[0].questions[0].prompt;
  }).toBe('Name one feature of a map.');
  const current = (await (await page.request.get(url)).json()).draft.sections[0].questions[0];
  expect(current).toEqual({ ...edited, prompt: 'Name one feature of a map.' });
});

test('rubric criteria persist and only appear in the teacher export', async ({ page }) => {
  const { url } = await seed(page);
  const first = page.locator('.question').first();
  await first.getByRole('button', { name: 'Add rubric criterion' }).click();
  await first.getByLabel('Criterion points').fill('6');
  await first.getByLabel('Expected answer criterion').fill('MAP_DIRECTION_CRITERION');
  await first.getByLabel('Criterion tag').selectOption({ label: 'AFB I' });
  await expect(first.getByText('Criteria assign 6 of 6 points')).toBeVisible();
  await page.getByRole('button', { name: 'Save version' }).click();
  await expect.poll(async () => {
    const doc = await (await page.request.get(url)).json();
    return doc.draft.sections[0].questions[0].rubricRows;
  }).toEqual([{ points: 6, text: 'MAP_DIRECTION_CRITERION', tag: 'I' }]);
  await page.reload();
  await expect(page.getByLabel('Expected answer criterion')).toHaveValue('MAP_DIRECTION_CRITERION');
  const teacher = await page.request.get(url + '/export?copy=teacher&format=print');
  const student = await page.request.get(url + '/export?copy=student&format=print');
  expect(await teacher.text()).toContain('MAP_DIRECTION_CRITERION');
  expect(await student.text()).not.toContain('MAP_DIRECTION_CRITERION');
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
  await expect.poll(async () => {
    const doc = await (await page.request.get(url)).json();
    return doc.draft?.sections.flatMap((section) => section.questions).length;
  }).toBeGreaterThan(0);
  const doc = await (await page.request.get(url)).json();
  expect(doc.settings.inclusions).toMatchObject({ student: true, teacher: false, citations: false });
  for (const task of doc.draft.sections.flatMap((section) => section.questions)) {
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
  await page.getByLabel('Role for Map.docx').selectOption('stimulus');
  await page.getByLabel('Role for Scanned map.pdf').selectOption('stimulus');
  await page.getByLabel('Role for Private key.txt').selectOption('answerKey');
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

test('exam plan and editor replace legacy grading copy and keep the compact workflow', async ({ page }) => {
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
  await expect(page.locator('.document-header-actions').getByRole('button')).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Simpler wording', exact: true })).toHaveCount(0);
  await expect(page.getByLabel('Bearbeitungshinweise (student instructions)')).toHaveValue(/^Bearbeitungszeit: 240 Minuten/);
  const checks = page.locator('#draft-review-notes');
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
  await plan.getByRole('checkbox', { name: 'Use Berlin map.txt' }).uncheck();
  await expect(plan.getByLabel('Role for Berlin map.txt')).toBeVisible();
  await plan.getByLabel('Role for Berlin map.txt').selectOption({ label: 'Student stimulus (M1)' });
  await expect(plan.getByRole('button', { name: 'Generate exam draft' })).toBeEnabled();
  await expect(page.getByRole('button', { name: 'Open exam editor →' })).toBeVisible();
});
