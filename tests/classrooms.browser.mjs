import { expect, test } from '@playwright/test';
import { pdf } from './fixtures.mjs';

test('class subject and grade columns stay separated on narrow screens', async ({ page }) => {
  const created = await page.request.post('/api/classes', {
    data: { title: 'Responsive table check', subject: 'Biology', grade: '5' },
  });
  expect(created.ok()).toBeTruthy();

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?lang=en');
  const subject = await page.getByRole('columnheader', { name: 'Subject', exact: true }).boundingBox();
  const grade = await page.getByRole('columnheader', { name: 'Grade / year', exact: true }).boundingBox();
  const tableRegion = page.getByRole('region', { name: 'Classes', exact: true });

  expect(subject?.width).toBeGreaterThanOrEqual(120);
  expect(grade?.x).toBeGreaterThanOrEqual((subject?.x ?? 0) + (subject?.width ?? 0));
  expect(await tableRegion.evaluate((element) => element.scrollWidth > element.clientWidth)).toBeTruthy();
});

test('class chat asks for missing fields and creates only after review', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?lang=en');
  const creates = [];
  page.on('request', (request) => {
    if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/classes')
      creates.push(request.postDataJSON());
  });
  await page.getByRole('button', { name: 'Create with AI' }).click();
  const dialog = page.getByRole('dialog');
  const send = async (message) => {
    await dialog.getByLabel('Your message').fill(message);
    await dialog.getByRole('button', { name: 'Send', exact: true }).click();
  };
  await send('Create a Biology class for grade 5');
  await expect(dialog.getByText('What should the class be called?')).toBeVisible();
  await expect(dialog.getByText('Needed', { exact: true })).toHaveCount(1);
  await send('Create a Biology class for grade 5');
  await expect(dialog.getByText('What should the class be called?')).toHaveCount(2);
  await expect(dialog.getByRole('button', { name: 'Review class' })).toHaveCount(0);
  await send('Green Team');
  await expect(dialog.getByText('Needed', { exact: true })).toHaveCount(0);
  await dialog.getByRole('button', { name: 'Review class' }).click();
  await expect(dialog.getByLabel('Class title')).toHaveValue('Green Team');
  await dialog.getByLabel('Class title').fill('Green Team 5');
  await dialog.getByRole('button', { name: 'Back to chat' }).click();
  await expect(dialog.getByRole('log')).toContainText('What should the class be called?');
  await expect(dialog.getByText('Green Team 5', { exact: true })).toBeVisible();
  await send('Grade: 6, Language: German');
  await dialog.getByRole('button', { name: 'Review class' }).click();
  await expect(dialog.getByLabel('Subject')).toHaveValue('Biology');
  await expect(dialog.getByLabel('Grade / year group')).toHaveValue('6');
  await expect(dialog.getByLabel('Default document language')).toHaveValue('de');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  expect(creates).toEqual([]);
  await dialog.getByRole('button', { name: 'Create class', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Green Team 5', exact: true })).toBeVisible();
  expect(creates).toHaveLength(1);
});

test('class chat shows actionable errors from the local model', async ({ page }) => {
  await page.goto('/?lang=en');
  await page.route('**/api/classes/chat', (route) =>
    route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify({
        statusCode: 503,
        message:
          'The class assistant could not complete the request. Check Ollama and the configured model, then retry.',
        error: 'Service Unavailable',
      }),
    }),
  );
  await page.getByRole('button', { name: 'Create with AI' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Your message').fill('Create a class');
  await dialog.getByRole('button', { name: 'Send', exact: true }).click();
  await expect(dialog.getByRole('alert')).toHaveText(
    'The class assistant could not complete the request. Check Ollama and the configured model, then retry.',
  );
});

test('plans a class and a lesson, reuses lesson context and finds the document again', async ({ page }, info) => {
  await page.setViewportSize({ width: 390, height: 844 });
  // The example appears only in the empty library. Keep it empty through both visits.
  await page.route('**/api/classes', route => route.fulfill({ json: [] }));
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Classes', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Create class', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Create document', exact: true })).toHaveCount(0);
  await page.goto('/?view=today&lang=en');
  await expect(page.getByRole('button', { name: 'Create document', exact: true })).toHaveCount(0);
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  const navigation = page.getByRole('navigation', { name: 'Workspace', exact: true });
  await page.getByRole('button', { name: 'Open menu', exact: true }).click();
  await expect(page.getByRole('dialog').getByRole('button', { name: 'Documents', exact: true })).toBeVisible();
  await page.keyboard.press('Escape');

  await page.screenshot({ path: info.outputPath('classes-mobile.png') });
  const example = page.getByRole('button', { name: 'Use the Biology example' });
  await example.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(example).toBeFocused();
  await example.click();
  let dialog = page.getByRole('dialog');
  await expect(dialog.getByLabel('Class title')).toHaveValue('Biology · Grade 5');
  await dialog.getByLabel('School year').fill('2026–27');
  await page.unroute('**/api/classes');
  await dialog.getByRole('button', { name: 'Create class', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Biology · Grade 5', exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);

  const classId = new URL(page.url()).searchParams.get('class');
  await expect(page.getByRole('button', { name: 'Create document', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Create document', exact: true }).click();
  dialog = page.getByRole('dialog');
  await expect(dialog.getByText('File this document under Biology · Grade 5.')).toBeVisible();
  await dialog.getByRole('button', { name: 'Create document', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Biology', exact: true })).toBeVisible();
  const classDocumentId = new URL(page.url()).searchParams.get('document');
  expect(classDocumentId).toBeTruthy();
  const classDocument = await (await page.request.get('/api/documents/' + classDocumentId)).json();
  expect(classDocument.context).toMatchObject({ classId, lessonId: null });
  await page.goto('/');
  await page.getByRole('button', { name: 'Biology · Grade 5', exact: true }).click();

  await expect(page.getByRole('button', { name: 'Add lesson', exact: true })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Lessons', exact: true })).toHaveCount(0);
  const legacy = await page.request.post('/api/classes/' + classId + '/lessons', {
    data: {
      title: 'Cells and living things',
      date: '2026-11-18',
      description: 'Compare two microscope images.',
      goals: 'Identify the cell wall and nucleus.',
    },
  });
  expect(legacy.ok()).toBeTruthy();
  await page.reload();
  await page.getByRole('button', { name: /Cells and living things.*0 documents/ }).click();
  await expect(page.getByRole('heading', { name: 'Cells and living things', exact: true })).toBeVisible();
  await expect(page.getByText('Identify the cell wall and nucleus.', { exact: true })).toBeVisible();

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.screenshot({ path: info.outputPath('lesson-desktop.png') });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Edit lesson' }).click();
  dialog = page.getByRole('dialog');
  await dialog.getByLabel('Lesson title').fill('Plant and animal cells');
  await dialog.getByRole('button', { name: 'Save lesson' }).click();
  await expect(page.getByRole('heading', { name: 'Plant and animal cells', exact: true })).toBeVisible();
  const lessonId = new URL(page.url()).searchParams.get('lesson');
  expect(lessonId).toBeTruthy();
  await page.goto('/?view=documents&lang=en');
  await page.getByRole('button', { name: 'Create document', exact: true }).click();
  dialog = page.getByRole('dialog');
  await dialog.getByText('Choose a location (optional)', { exact: true }).click();
  await dialog.getByRole('combobox', { name: 'Class', exact: true }).selectOption({ label: 'Biology · Grade 5' });
  const classLessonPicker = dialog.getByRole('combobox', { name: 'Lesson', exact: true });
  await expect(classLessonPicker).toBeVisible();
  await classLessonPicker.selectOption({ label: 'Plant and animal cells' });
  await dialog.getByLabel('Document type').selectOption({ label: 'Quiz' });
  await dialog.getByRole('button', { name: 'Create document', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Plant and animal cells · Quiz', exact: true })).toBeVisible();
  await expect(page.getByLabel('Mandatory task sequence (Aufgabenstellung)')).toHaveValue(/Identify the cell wall and nucleus/);
  await expect(page.getByLabel('Subject', { exact: true })).toHaveValue('Biology');
  await expect(page.getByLabel('Grade / year', { exact: true })).toHaveValue('Grade 5');

  await page.getByRole('button', { name: 'Open menu', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Documents', exact: true }).click();
  await page.getByLabel('Filter by class').selectOption({ label: 'Biology · Grade 5' });
  await expect(page.getByRole('button', { name: /^Plant and animal cells · Quiz/ }).first()).toBeVisible();
  await page
    .getByRole('button', { name: /^Plant and animal cells · Quiz/ })
    .first()
    .click();
  await expect(page.locator('.document-header h1')).toHaveText('Plant and animal cells · Quiz');
  await page.locator('.document-header').getByLabel('Document actions').click();
  await page.getByRole('button', { name: 'Organize', exact: true }).click();
  dialog = page.getByRole('dialog');
  const lessonPicker = dialog.getByRole('combobox', { name: 'Lesson', exact: true });
  await expect(lessonPicker).toHaveValue(lessonId);
  await lessonPicker.selectOption({ label: 'Class only' });
  await dialog.getByRole('button', { name: 'Save location' }).click();
  await expect(page.getByText('Document filed under Biology · Grade 5.', { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Biology · Grade 5', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Biology · Grade 5', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Class documents', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /Plant and animal cells.*0 documents/ })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Create document', exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Archive class' }).click();
  await expect(page.getByText(/This class is archived/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Create document', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Reopen class' }).click();
  await expect(page.getByRole('button', { name: 'Create document', exact: true })).toBeVisible();
});

test('a document can choose existing teacher sources and deselect them without unlinking', async ({ page }) => {
  const classroom = await (await page.request.post('/api/classes', {
    data: { title: 'Source picker class', subject: 'Geography', grade: '10' },
  })).json();
  const document = await (await page.request.post('/api/documents', {
    data: { kind: 'Worksheet', context: { classId: classroom.id, lessonId: null } },
  })).json();
  const upload = await (await page.request.post('/api/library/upload', { multipart: {
    file: { name: 'weather-map.txt', mimeType: 'text/plain', buffer: Buffer.from('Weather maps show pressure and wind.') },
  } })).json();
  const second = await (await page.request.post('/api/library/upload', { multipart: {
    file: { name: 'cloud-map.txt', mimeType: 'text/plain', buffer: Buffer.from('Cloud maps show the weather.') },
  } })).json();
  expect(upload.id).toBeTruthy();
  await expect.poll(async () => {
    const sources = await (await page.request.get('/api/library')).json();
    return [upload.id, second.id].every((id) => sources.find((item) => item.id === id)?.status === 'ready');
  }).toBe(true);
  await page.goto('/?document=' + document.id + '&view=brief&lang=en');
  const choose = page.getByRole('button', { name: 'Choose from knowledge base', exact: true });
  await expect(choose).toBeVisible();
  await choose.click();
  const picker = page.getByRole('dialog', { name: 'Choose from knowledge base' });
  await picker.getByRole('checkbox').nth(0).check();
  await picker.getByRole('checkbox').nth(1).check();
  await picker.getByRole('button', { name: 'Add selected materials' }).click();
  await expect(page.getByText('2 selected')).toBeVisible();
  await expect(page.getByText('weather-map.txt', { exact: true }).first()).toBeVisible();
  const removedName = await page.getByRole('button', { name: 'Remove from selection' }).first().locator('..').locator('span').textContent();
  expect(removedName).toBeTruthy();
  await page.getByRole('button', { name: 'Remove from selection' }).first().click();
  await expect(page.getByText('1 selected')).toBeVisible();
  await choose.click();
  await picker.getByRole('checkbox', { name: new RegExp(removedName.trim()) }).check();
  await picker.getByRole('button', { name: 'Add selected materials' }).click();
  await expect(page.getByText('2 selected')).toBeVisible();
  await page.getByRole('button', { name: 'Remove from selection' }).first().click();
  await expect(page.getByText('1 selected')).toBeVisible();
  const classLibrary = await (await page.request.get('/api/classes/' + classroom.id + '/library')).json();
  expect([upload.id, second.id].every((id) => classLibrary.materials.some((item) => item.id === id))).toBe(true);
  await page.getByLabel('Upload source files').setInputFiles({
    name: 'new-source.txt', mimeType: 'text/plain', buffer: Buffer.from('A new source for this document.'),
  });
  await expect(page.getByText('2 selected')).toBeVisible();
  const teacherLibrary = await (await page.request.get('/api/library')).json();
  expect(teacherLibrary.some((item) => item.name === 'new-source' && item.file_ext === '.txt' &&
    item.linked_classes.some((link) => link.class_id === classroom.id))).toBe(true);
});

test('class materials and duplicates can be reused from a filed document', async ({ page }) => {
  const createdClass = await (
    await page.request.post('/api/classes', { data: { title: 'Reusable geography', subject: 'Geography', grade: '7' } })
  ).json();
  const lesson = await (
    await page.request.post('/api/classes/' + createdClass.id + '/lessons', { data: { title: 'Using maps' } })
  ).json();
  const context = { classId: createdClass.id, lessonId: null };
  const doc = await (await page.request.post('/api/documents', { data: { kind: 'Worksheet', context } })).json();
  const other = await (await page.request.post('/api/documents', { data: { kind: 'Worksheet', context } })).json();
  const note = await (await page.request.post('/api/documents/' + doc.id + '/notes', {
    data: { name: 'Reusable map notes', text: 'Map scales show distance.' },
  })).json();
  expect((await page.request.post('/api/documents/' + doc.id + '/sources/' + note.id + '/share')).ok()).toBe(true);

  await page.goto('/?document=' + doc.id + '&view=brief&lang=en');
  await expect(page.getByLabel('Source actions')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Save to class materials' })).toHaveCount(0);
  await page.getByText('More ways to add materials', { exact: true }).click();
  await page.getByText('Class materials', { exact: true }).click();
  await expect(page.getByRole('button', { name: 'Added', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Remove from document Reusable map notes' }).click();
  await expect(page.getByRole('button', { name: 'Remove from document Reusable map notes' })).toHaveCount(0);
  expect((await (await page.request.get('/api/documents/' + doc.id)).json()).sources[0].archived).toBe(true);

  await page.goto('/?document=' + other.id + '&view=brief&lang=en');
  await page.getByText('More ways to add materials', { exact: true }).click();
  await page.getByText('Class materials', { exact: true }).click();
  await page.getByRole('button', { name: 'Use material' }).click();
  await expect(page.getByRole('button', { name: 'Added', exact: true })).toBeDisabled();
  await page.getByLabel('Mandatory task sequence (Aufgabenstellung)').fill('A worksheet about map scales.');
  await page.getByRole('button', { name: 'Save plan', exact: true }).click();
  await page.getByLabel('Document actions').click();
  await page.getByRole('button', { name: 'Duplicate document' }).click();
  const dialog = page.getByRole('dialog', { name: 'Duplicate document' });
  await dialog.getByRole('combobox', { name: 'Lesson', exact: true }).selectOption({ label: 'Using maps' });
  await dialog.getByRole('button', { name: 'Duplicate document' }).click();
  await expect(page.getByText('Document duplicated.', { exact: true })).toBeVisible();
  const duplicateId = new URL(page.url()).searchParams.get('document');
  expect(duplicateId).not.toBe(other.id);
  const duplicate = await (await page.request.get('/api/documents/' + duplicateId)).json();
  expect(duplicate.context.lessonId).toBe(lesson.id);
  expect(duplicate.sources[0].name).toBe('Reusable map notes');
});

test('teachers name PDFs, organize topics and choose exact exam materials on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const classroom = await (
    await page.request.post('/api/classes', {
      data: { title: 'Geography · Grade 5', subject: 'Geography', grade: '5' },
    })
  ).json();
  await page.goto('/?class=' + classroom.id + '&lang=en');
  await page.getByRole('button', { name: 'Topics', exact: true }).click();
  await page.getByRole('button', { name: 'Add topic', exact: true }).click();
  await page.getByRole('dialog').getByLabel('Topic title').fill('Weather and Climate');
  await page.getByRole('button', { name: 'Save topic', exact: true }).click();
  await expect(page.getByText('Weather and Climate', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Materials', exact: true }).click();
  await page.locator('input[type=file]').setInputFiles([
    {
      name: 'weather-scan.pdf',
      mimeType: 'application/pdf',
      buffer: pdf('Weather describes short-term atmospheric conditions.'),
    },
    {
      name: 'clouds-scan.pdf',
      mimeType: 'application/pdf',
      buffer: pdf('Cumulus clouds often form when warm air rises.'),
    },
    {
      name: 'layout-scan.pdf',
      mimeType: 'application/pdf',
      buffer: pdf('Assessment layout with space for student answers.'),
    },
  ]);
  let dialog = page.getByRole('dialog');
  await expect(dialog.getByLabel('Material title').first()).toHaveValue('weather-scan');
  for (const [index, title] of ['Weather Basics', 'Cloud Types', 'Past Exam Layout'].entries()) {
    await dialog.getByLabel('Material title').nth(index).fill(title);
  }
  await dialog.getByLabel('New topic for these files').fill('Maps');
  await dialog.getByRole('button', { name: 'Create and assign' }).click();
  const groups = dialog.getByRole('group', { name: 'Topics (optional)' });
  await expect(groups.first().getByRole('checkbox', { name: 'Maps' })).toBeChecked();
  await groups.nth(2).getByRole('checkbox', { name: 'Maps' }).uncheck();
  for (const index of [0, 1]) {
    await groups.nth(index).getByRole('checkbox', { name: 'Maps' }).uncheck();
    await groups.nth(index).getByRole('checkbox', { name: 'Weather and Climate' }).check();
  }
  await dialog.getByRole('button', { name: 'Upload files', exact: true }).click();
  await expect(page.getByText('Ready to use', { exact: true })).toHaveCount(3, { timeout: 15_000 });
  await page.goto('/?view=documents&lang=en');
  await page.getByRole('button', { name: 'Create document', exact: true }).click();
  dialog = page.getByRole('dialog');
  await dialog.getByText('Choose a location (optional)', { exact: true }).click();
  await dialog.getByRole('combobox', { name: 'Class', exact: true }).selectOption({ label: 'Geography · Grade 5' });
  await expect(dialog.getByRole('checkbox', { name: 'Weather and Climate', exact: true })).toBeVisible();
  await dialog.getByLabel('Document type').selectOption({ label: 'Exam' });
  const allTopics = dialog.getByRole('checkbox', { name: 'All topics in this class' });
  const unassigned = dialog.getByRole('checkbox', { name: 'Past Exam Layout', exact: true });
  await allTopics.check();
  await expect(unassigned).toBeChecked();
  await expect(dialog.getByText('Sources selected: 3 of 16')).toBeVisible();
  await unassigned.uncheck();
  await expect(dialog.getByText('Sources selected: 2 of 16')).toBeVisible();
  await allTopics.uncheck();
  const weatherTopic = dialog.getByRole('checkbox', { name: 'Weather and Climate', exact: true });
  await expect(weatherTopic).not.toBeChecked();
  await weatherTopic.check();
  await expect(dialog.getByRole('checkbox', { name: 'Weather Basics', exact: true })).toBeChecked();
  await dialog.getByRole('checkbox', { name: 'Cloud Types', exact: true }).uncheck();
  await expect(dialog.getByRole('checkbox', { name: 'Past Exam Layout', exact: true })).toHaveCount(0);
  await dialog.getByLabel('Format reference (optional)').selectOption({ label: 'Past Exam Layout' });
  await expect(dialog.getByText('Sources selected: 2 of 16')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await dialog.getByRole('button', { name: 'Create document', exact: true }).click();
  await expect(page.getByLabel('Mandatory task sequence (Aufgabenstellung)')).toBeVisible();
  const id = new URL(page.url()).searchParams.get('document');
  const document = await (await page.request.get('/api/documents/' + id)).json();
  expect(document.settings.brief.topics).toBe('Weather and Climate');
  assertSelectedMaterials(document);

  await page.goto('/?class=' + classroom.id + '&lang=en');
  await page.getByRole('button', { name: 'Create document', exact: true }).click();
  await allTopics.check();
  await expect(unassigned).toBeChecked();
  await dialog.getByRole('button', { name: 'Create document', exact: true }).click();
  await expect(page.getByText('3 selected', { exact: true })).toBeVisible();
  const wholeClassId = new URL(page.url()).searchParams.get('document');
  const wholeClass = await (await page.request.get('/api/documents/' + wholeClassId)).json();
  expect(wholeClass.sources).toHaveLength(3);
  expect(wholeClass.sources.every(source => source.status === 'ready' && source.chunks > 0)).toBe(true);
  expect(wholeClass.settings.sources.map(source => source.role)).toEqual(['content', 'content', 'content']);
});

function assertSelectedMaterials(document) {
  const sources = new Map(document.sources.map((source) => [source.id, source.name]));
  expect(document.settings.sources.map((source) => [sources.get(source.id), source.role])).toEqual([
    ['Weather Basics', 'content'],
    ['Past Exam Layout', 'format'],
  ]);
}

import { ensureDocumentTypes } from './type-fixtures.mjs';
test.beforeEach(async ({ request }) => {
  await ensureDocumentTypes(request);
});
