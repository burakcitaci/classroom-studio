import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';

test('document type audit icon opens only type protocols in a sheet', async ({ page }) => {
  let requestedKind = '';
  const runId = randomUUID();
  await page.route('**/api/audit?*', (route) => {
    requestedKind = new URL(route.request().url()).searchParams.get('activityKind');
    return route.fulfill({ json: { items: [{ id: runId, activityKind: 'documentTypeGuidance',
      title: 'Abitur', created: new Date().toISOString(), stage: 'succeeded', model: 'demo',
      promptVersion: 'document-type-guidance-v1', parameters: { temperature: 0.5, seed: 42, numPredict: 1200 },
      warnings: [], settings: { kind: 'documentTypeGuidance' }, reviewPasses: [], sourceName: 'rules.pdf' }],
    page: 1, pageSize: 10, total: 1, hasMore: false, totals: { runs: 1, input: 0, output: 0,
      reported: { input: 0, output: 0 } } } });
  });
  await page.route('**/api/audit/' + runId, (route) =>
    route.fulfill({ json: { id: runId, modelRequests: [] } }));
  await page.goto('/?view=types&lang=en');
  await page.getByRole('button', { name: 'Document type AI protocols' }).click();
  const list = page.getByRole('dialog', { name: 'Document type AI protocols' });
  await expect(list.getByText('Abitur')).toBeVisible();
  expect(requestedKind).toBe('documentTypeGuidance');
  await list.getByRole('button', { name: /Abitur/ }).click();
  const detail = page.getByRole('dialog', { name: 'Abitur' });
  await expect(detail.getByText('rules.pdf')).toBeVisible();
  await detail.getByRole('button', { name: 'Close dialog' }).click();
  await expect(list).toBeVisible();
});

test('type names use less width than guidance and German output badges contain their labels', async ({ page }, info) => {
  const templates = [
    { title: 'Abitur', audience: 'student' },
    { title: 'Erwartungshorizont', audience: 'teacher' },
  ].map((type, index) => ({
    ...type,
    id: '00000000-0000-4000-8000-00000000000' + (index + 1),
    guidance: 'Erstelle eine Vorlage mit klaren Aufgaben, nachvollziehbaren Lösungen und transparenter Punkteverteilung.',
    updated: '2026-11-12T12:00:00Z',
    archived: false,
    edit: 0,
  }));
  await page.route('**/api/document-types', (route) => route.fulfill({ json: templates }));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/?view=types&lang=de');
  const table = page.getByRole('table');
  const name = table.getByRole('columnheader', { name: 'Name des Typs' });
  const guidance = table.getByRole('columnheader', { name: 'Wiederverwendbare Vorgaben' });
  const badges = table.locator('.type-output-cell [data-slot="badge"]');
  await expect(badges).toHaveText(['Fassung für Lernende', 'Fassung für Lehrkräfte']);
  await page.evaluate(() => document.fonts.ready);
  expect((await name.boundingBox()).width).toBeLessThan((await guidance.boundingBox()).width);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    const allTextFits = await badges.evaluateAll((elements) => elements.every((badge) => {
      const bounds = badge.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(badge);
      return [...range.getClientRects()].every((text) => text.left >= bounds.left + 5 && text.right <= bounds.right - 5);
    }));
    expect(allTextFits).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    if (width === 1440) {
      expect(await badges.evaluateAll((elements) => elements.every((badge) => {
        const range = document.createRange();
        range.selectNodeContents(badge);
        return range.getClientRects().length === 1;
      }))).toBe(true);
      await page.screenshot({ path: info.outputPath('document-types-spacing-de.png'), animations: 'disabled' });
    }
  }
});

test('type table opens an editable sheet and deletion removes dropdown choices without changing documents', async ({
  page,
}, info) => {
  const title = 'Sheet lifecycle ' + randomUUID().slice(0, 8);
  const original = 'Use source materials to create application tasks.';
  const type = await (
    await page.request.post('/api/document-types', { data: { title, guidance: original, audience: 'student' } })
  ).json();
  await page.goto('/?view=documents&lang=en');
  await page.getByRole('button', { name: 'Create document', exact: true }).click();
  const picker = page.getByRole('dialog').getByRole('combobox', { name: /^Document type/ });
  const savedTypes = await (await page.request.get('/api/document-types')).json();
  await expect.poll(() =>
    picker.locator('option').evaluateAll((options) => options.map((option) => option.value).sort()),
  ).toEqual(savedTypes.map((type) => type.id).sort());
  await picker.selectOption(type.id);
  await page.getByRole('dialog').getByRole('button', { name: 'Create document', exact: true }).click();
  await expect(page.getByLabel('Mandatory task sequence (Aufgabenstellung)')).toBeVisible();
  const documentId = new URL(page.url()).searchParams.get('document');
  await page
    .getByRole('navigation', { name: 'Workspace', exact: true })
    .getByRole('button', { name: 'Documents', exact: true })
    .click();
  await page.getByRole('navigation', { name: 'Workspace' }).getByRole('button', { name: 'Document types', exact: true }).click();
  await expect(page.getByRole('table')).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  const row = page.getByRole('row').filter({ has: page.getByRole('button', { name: title, exact: true }) });
  await expect(page.getByRole('columnheader', { name: 'Actions' })).toBeVisible();
  await row.getByRole('button', { name: 'Type actions' }).press('Enter');
  await page.getByRole('menuitem', { name: 'Edit type' }).press('Enter');
  const sheet = page.getByRole('dialog', { name: title, exact: true });
  await expect(sheet.locator('.drawer-panel')).toBeVisible();
  await sheet.getByLabel('Reusable guidance', { exact: true }).fill('Updated reusable guidance for future documents.');
  await sheet.getByRole('button', { name: 'Save type', exact: true }).click();
  await expect(sheet).toHaveCount(0);
  await page.reload();
  await page.getByRole('button', { name: title, exact: true }).click();
  await expect(sheet.getByLabel('Reusable guidance', { exact: true })).toHaveValue(
    'Updated reusable guidance for future documents.',
  );
  await page.screenshot({ path: info.outputPath('document-type-sheet.png'), animations: 'disabled' });
  await sheet.getByRole('button', { name: 'Close dialog' }).click();
  await page.setViewportSize({ width: 390, height: 844 });
  const actions = row.getByRole('button', { name: 'Type actions' });
  const remove = page.getByRole('menuitem', { name: 'Delete type', exact: true });
  await expect(actions).toBeInViewport();
  await actions.click();
  await remove.click();
  await expect(sheet.getByText('Remove this type from the selection?', { exact: false })).toBeVisible();
  await expect(sheet.getByLabel('Reusable guidance', { exact: true })).toHaveCount(0);
  await sheet.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(sheet).toHaveCount(0);
  await expect(row).toBeVisible();
  await actions.click();
  await remove.click();
  await sheet.getByRole('button', { name: 'Delete type', exact: true }).click();
  await expect(sheet).toHaveCount(0);
  await expect(page.getByRole('button', { name: title, exact: true })).toHaveCount(0);
  const document = await (await page.request.get('/api/documents/' + documentId)).json();
  expect(document.settings.brief.documentType.guidance).toBe(original);
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/?view=documents&lang=en');
  await page.getByRole('button', { name: 'Create document', exact: true }).click();
  await expect(page.getByRole('dialog').locator('option[value="' + type.id + '"]')).toHaveCount(0);
});

test('an empty managed type list offers creation instead of hardcoded types', async ({ page }) => {
  await page.route('**/api/document-types', (route) =>
    route.request().method() === 'GET' ? route.fulfill({ json: [] }) : route.continue(),
  );
  await page.goto('/?view=documents&lang=en');
  await page.getByRole('button', { name: 'Create document', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('combobox')).toHaveCount(0);
  await expect(dialog.getByText(/No document types yet/)).toBeVisible();
  await dialog.getByRole('button', { name: 'Manage document types', exact: true }).click();
  await expect(page).toHaveURL(/view=types/);
  await expect(page.getByText(/^No document types yet/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Create type', exact: true })).toHaveCount(1);
});

test('document type form keeps the knowledge-base suggestion button without curriculum fields', async ({ page }) => {
  await page.goto('/?view=types&lang=en');
  await page.getByRole('button', { name: 'Create type', exact: true }).click();
  await page.getByLabel('Type name', { exact: true }).fill('Abitur');
  await expect(page.getByRole('button', { name: 'Suggest from knowledge base', exact: true })).toBeVisible();
  await expect(page.getByText('Curriculum and AFB guidance', { exact: true })).toHaveCount(0);
  await expect(page.getByLabel('Curriculum URL (optional)', { exact: true })).toHaveCount(0);
  await expect(page.getByText('AFB I', { exact: true })).toHaveCount(0);
  await expect(page.getByLabel('Material requirements (optional)', { exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Suggest from knowledge base', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'Suggest from knowledge base' })).toBeVisible();
});

test('knowledge-base suggestion picker lists unready uploads but prevents selecting them', async ({ page }) => {
  await page.route('**/api/library', (route) => route.fulfill({ json: [
    { id: 'av-pruefungen', name: 'av-pruefungen.pdf', type: 'file', status: 'error', archived: false, material_id: null },
    { id: 'globalisierung', name: 'bpb_TB_133_Globalisierung_BF.pdf', type: 'file', status: 'ready', archived: false, material_id: null },
  ] }));
  await page.goto('/?view=types&lang=en');
  await page.getByRole('button', { name: 'Create type', exact: true }).click();
  await page.getByLabel('Type name', { exact: true }).fill('Abitur');
  await page.getByRole('button', { name: 'Suggest from knowledge base', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Suggest from knowledge base' });
  const sourcePicker = dialog.getByRole('combobox', { name: 'Choose a source' });
  const unready = sourcePicker.getByRole('option', { name: 'av-pruefungen.pdf · Needs attention' });
  await expect(unready).toBeDisabled();
  await expect(sourcePicker.getByRole('option', { name: 'bpb_TB_133_Globalisierung_BF.pdf' })).toBeEnabled();
});

test('a source needs Generate and the teacher reviews guidance before applying it', async ({ page }) => {
  const generated = 'Create Abitur tasks grounded in the selected material.';
  let suggestionBody = null;
  let savedBody = null;
  await page.route('**/api/document-types', (route) => {
    if (route.request().method() === 'GET') return route.fulfill({ json: [] });
    savedBody = route.request().postDataJSON();
    return route.fulfill({ json: {
      id: 'created-abitur-type',
      edit: 0,
      ...savedBody,
      updated: '2026-12-31T00:00:00.000Z',
      archived: false,
    } });
  });
  await page.route('**/api/library', (route) => route.fulfill({ json: [{
    id: 'abitur-source',
    name: 'abitur-material.pdf',
    type: 'file',
    status: 'ready',
    archived: false,
    material_id: null,
  }] }));
  await page.route('**/api/document-types/guidance/suggest', async (route) => {
    suggestionBody = route.request().postDataJSON();
    await route.fulfill({ json: { guidance: generated } });
  });
  await page.goto('/?view=types&lang=en');
  await page.getByRole('button', { name: 'Create type', exact: true }).click();
  await page.getByLabel('Type name', { exact: true }).fill('Abitur');
  const guidance = page.getByLabel('Reusable guidance', { exact: true });
  await guidance.fill('Old guidance that should be replaced.');
  await page.getByRole('button', { name: 'Suggest from knowledge base', exact: true }).click();
  const picker = page.getByRole('dialog', { name: 'Suggest from knowledge base' });
  const generate = picker.getByRole('button', { name: 'Generate', exact: true });
  await expect(generate).toBeDisabled();
  await picker.getByRole('combobox', { name: 'Choose a source' }).selectOption('abitur-source');
  await expect(generate).toBeEnabled();
  expect(suggestionBody).toBeNull();
  await picker.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(picker).toHaveCount(0);
  await expect(guidance).toHaveValue('Old guidance that should be replaced.');
  await page.getByRole('button', { name: 'Suggest from knowledge base', exact: true }).click();
  const reopened = page.getByRole('dialog', { name: 'Suggest from knowledge base' });
  await reopened.getByRole('combobox', { name: 'Choose a source' }).selectOption('abitur-source');
  await reopened.getByRole('button', { name: 'Generate', exact: true }).click();
  await expect(reopened).toHaveCount(0);
  await expect(guidance).toHaveCount(0);
  await page.route('**/api/audit?*', (route) => route.fulfill({ json: { items: [{
    id: '00000000-0000-4000-8000-000000000456', activityKind: 'documentTypeGuidance',
    title: 'Abitur', created: new Date().toISOString(), stage: 'succeeded', model: 'demo',
    promptVersion: 'document-type-guidance-v1', parameters: { temperature: 0.5, seed: 42, numPredict: 1200 },
    warnings: [], settings: { kind: 'documentTypeGuidance' }, reviewPasses: [], sourceName: 'abitur-material.pdf',
  }], page: 1, pageSize: 10, total: 1, hasMore: false, totals: { runs: 1, input: 0, output: 0,
    reported: { input: 0, output: 0 } } } }));
  await page.route('**/api/audit/00000000-0000-4000-8000-000000000456', (route) =>
    route.fulfill({ json: { id: '00000000-0000-4000-8000-000000000456', modelRequests: [] } }));
  await page.getByRole('button', { name: 'View audit', exact: true }).click();
  const protocol = page.getByRole('dialog', { name: 'Abitur' });
  await expect(protocol.getByText('abitur-material.pdf')).toBeVisible();
  await protocol.getByRole('button', { name: 'Close dialog' }).click();
  await expect(page.getByText(generated)).toBeVisible();
  await expect(guidance).toHaveValue('Old guidance that should be replaced.');
  expect(suggestionBody).toEqual({ sourceId: 'abitur-source', title: 'Abitur', currentGuidance: 'Old guidance that should be replaced.' });
  expect(savedBody).toBeNull();
  await page.getByRole('button', { name: 'Use this guidance', exact: true }).click();
  await expect(guidance).toHaveValue(generated);
  await page.getByRole('button', { name: 'Save type', exact: true }).click();
  await expect.poll(() => savedBody).toMatchObject({ title: 'Abitur', guidance: generated });
});

test('refreshing an existing type keeps its guidance until the teacher applies the proposal', async ({ page }) => {
  const existing = {
    id: '00000000-0000-4000-8000-000000000123', title: 'Abitur', guidance: 'Keep existing exam requirements.',
    audience: 'student', edit: 3, archived: false, updated: '2026-12-31T00:00:00.000Z',
  };
  let requestBody = null;
  await page.route('**/api/document-types', (route) => route.fulfill({ json: [existing] }));
  await page.route('**/api/library', (route) => route.fulfill({ json: [{
    id: '00000000-0000-4000-8000-000000000456', name: 'exam-rules.pdf', type: 'file',
    status: 'ready', archived: false, material_id: null,
  }] }));
  await page.route('**/api/document-types/guidance/suggest', (route) => {
    requestBody = route.request().postDataJSON();
    return route.fulfill({ json: { guidance: 'Keep existing exam requirements. Add a clear marking scheme.' } });
  });
  await page.goto('/?view=types&lang=en');
  await page.getByRole('button', { name: 'Abitur', exact: true }).click();
  const guidance = page.getByLabel('Reusable guidance', { exact: true });
  await page.getByRole('button', { name: 'Suggest from knowledge base', exact: true }).click();
  const picker = page.getByRole('dialog', { name: 'Suggest from knowledge base' });
  await picker.getByRole('combobox', { name: 'Choose a source' }).selectOption('00000000-0000-4000-8000-000000000456');
  await picker.getByRole('button', { name: 'Generate', exact: true }).click();
  await expect(picker).toHaveCount(0);
  await expect(guidance).toHaveCount(0);
  await page.getByRole('button', { name: 'Review', exact: true }).click();
  await expect(page.getByText('Keep existing exam requirements. Add a clear marking scheme.')).toBeVisible();
  await expect(page.getByRole('dialog', { name: 'Abitur' }).getByText('Keep existing exam requirements.', { exact: true })).toBeVisible();
  await expect(guidance).toHaveValue(existing.guidance);
  expect(requestBody).toMatchObject({ title: 'Abitur', currentGuidance: existing.guidance });
  await page.getByRole('button', { name: 'Use this guidance', exact: true }).click();
  await expect(guidance).toHaveValue('Keep existing exam requirements. Add a clear marking scheme.');
});

test('canceling an in-flight guidance request leaves the form unchanged', async ({ page }) => {
  let started;
  let release;
  const requestStarted = new Promise((resolve) => { started = resolve; });
  const releaseResponse = new Promise((resolve) => { release = resolve; });
  await page.route('**/api/library', (route) => route.fulfill({ json: [{
    id: '00000000-0000-4000-8000-000000000456', name: 'exam-rules.pdf', type: 'file',
    status: 'ready', archived: false, material_id: null,
  }] }));
  await page.route('**/api/document-types/guidance/suggest', async (route) => {
    started();
    await releaseResponse;
    try { await route.fulfill({ json: { guidance: 'Canceled proposal' } }); } catch { /* Request was aborted. */ }
  });
  await page.goto('/?view=types&lang=en');
  await page.getByRole('button', { name: 'Create type', exact: true }).click();
  await page.getByLabel('Type name', { exact: true }).fill('Abitur');
  const guidance = page.getByLabel('Reusable guidance', { exact: true });
  await guidance.fill('Keep this draft.');
  await page.getByRole('button', { name: 'Suggest from knowledge base', exact: true }).click();
  const picker = page.getByRole('dialog', { name: 'Suggest from knowledge base' });
  await picker.getByRole('combobox', { name: 'Choose a source' }).selectOption('00000000-0000-4000-8000-000000000456');
  await picker.getByRole('button', { name: 'Generate', exact: true }).click();
  await requestStarted;
  await expect(picker).toHaveCount(0);
  await expect(page.getByText('Generating reusable guidance from the selected source…')).toBeVisible();
  await expect(guidance).toHaveCount(0);
  await page.getByRole('button', { name: 'Cancel', exact: true }).click();
  release();
  await expect(picker).toHaveCount(0);
  await expect(guidance).toHaveValue('Keep this draft.');
});

test('guidance toast opens AI activity while generation continues', async ({ page }) => {
  let release;
  const pending = new Promise((resolve) => { release = resolve; });
  await page.route('**/api/library', (route) => route.fulfill({ json: [{
    id: '00000000-0000-4000-8000-000000000457', name: 'rules.txt', type: 'file',
    status: 'ready', archived: false, material_id: null,
  }] }));
  await page.route('**/api/document-types/guidance/suggest', async (route) => {
    await pending;
    await route.fulfill({ json: { guidance: 'Keep clear exam marking rules.' } });
  });
  await page.goto('/?view=types&lang=en');
  await page.getByRole('button', { name: 'Create type', exact: true }).click();
  await page.getByLabel('Type name', { exact: true }).fill('Abitur activity');
  await page.getByRole('button', { name: 'Suggest from knowledge base' }).click();
  await page.getByRole('dialog', { name: 'Suggest from knowledge base' })
    .getByRole('combobox', { name: 'Choose a source' }).selectOption('00000000-0000-4000-8000-000000000457');
  await page.getByRole('button', { name: 'Generate', exact: true }).click();
  const [activity] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('button', { name: 'View audit' }).click(),
  ]);
  await expect(activity).toHaveURL(/view=audit/);
  await expect(activity.getByLabel('Search audit records')).toHaveValue('Abitur activity');
  release();
  await expect(page.getByText('Guidance proposal ready to review.')).toBeVisible();
});

test('document type guidance uses the selected Ollama model', async ({ page }) => {
  let requestBody = null;
  await page.route('**/api/status', (route) => route.fulfill({ json: {
    provider: 'ollama', model: 'default:8b', geminiReview: false,
  } }));
  await page.route('**/api/models', (route) => route.fulfill({ json: ['default:8b', 'available:7b'] }));
  await page.route('**/api/library', (route) => route.fulfill({ json: [{
    id: '00000000-0000-4000-8000-000000000456', name: 'exam-rules.pdf', type: 'file',
    status: 'ready', archived: false, material_id: null,
  }] }));
  await page.route('**/api/document-types/guidance/suggest', (route) => {
    requestBody = route.request().postDataJSON();
    return route.fulfill({ json: { guidance: 'Reusable exam requirements.' } });
  });
  await page.goto('/?view=types&lang=en');
  await page.getByRole('button', { name: 'Create type', exact: true }).click();
  await page.getByLabel('Type name', { exact: true }).fill('Abitur');
  await page.getByRole('button', { name: 'Suggest from knowledge base', exact: true }).click();
  const picker = page.getByRole('dialog', { name: 'Suggest from knowledge base' });
  await picker.getByRole('combobox', { name: 'Choose a source' }).selectOption('00000000-0000-4000-8000-000000000456');
  await picker.getByRole('combobox', { name: 'Ollama model' }).selectOption('available:7b');
  await picker.getByRole('button', { name: 'Generate', exact: true }).click();
  await expect.poll(() => requestBody).toMatchObject({ model: 'available:7b', title: 'Abitur' });
});

test('saving a reusable type does not create a document; creation selects it from a dropdown', async ({ page }) => {
  let documentPosts = 0;
  page.on('request', (request) => {
    if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/documents') documentPosts++;
  });
  await page.goto('/?view=documents&lang=en');
  await page.getByRole('navigation', { name: 'Workspace' }).getByRole('button', { name: 'Document types', exact: true }).click();
  await page.getByRole('button', { name: 'Create type', exact: true }).click();
  await page.getByLabel('Type name', { exact: true }).fill('Abitur practice');
  await page.getByLabel('Reusable guidance', { exact: true }).fill('Create exam practice with clear tasks and points.');
  await page.getByRole('button', { name: 'Save type', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Abitur practice', exact: true })).toBeVisible();
  expect(documentPosts).toBe(0);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('table')).toBeVisible();
  await page.goto('/?view=documents&lang=en');
  await page.getByRole('button', { name: 'Create document', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('combobox', { name: /^Document type/ }).selectOption({ label: 'Abitur practice' });
  await dialog.getByRole('button', { name: 'Create document', exact: true }).click();
  await expect(page.getByLabel('Mandatory task sequence (Aufgabenstellung)')).toBeVisible();
  expect(documentPosts).toBe(1);
  const id = new URL(page.url()).searchParams.get('document');
  const saved = await (await page.request.get('/api/documents/' + id)).json();
  expect(saved.settings.brief.documentType.title).toBe('Abitur practice');
});

test('teachers can save and reuse their own document guidance from Brief & Sources', async ({ page }) => {
  const doc = await (await page.request.post('/api/documents', { data: { kind: 'Exam' } })).json();
  await page.goto('/?document=' + doc.id + '&view=brief&lang=en');
  await page.getByLabel('Document actions').click();
  await page.getByRole('button', { name: 'Manage document types', exact: true }).click();
  await page.getByRole('button', { name: 'Create type', exact: true }).click();
  await page.getByRole('button', { name: 'Start with Erwartungshorizont', exact: true }).click();
  await expect(page.getByLabel('Type name', { exact: true })).toHaveValue('Erwartungshorizont');
  await page.getByLabel('Type name', { exact: true }).fill('Marking guide browser test');
  await page
    .getByLabel('Reusable guidance', { exact: true })
    .fill('Give exact model answers and award points for each step.');
  await page.getByRole('button', { name: 'Save type', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Marking guide browser test', exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByLabel('Document actions').click();
  await page.getByRole('button', { name: 'Change document type', exact: true }).click();
  const typePicker = page.getByRole('dialog').getByRole('combobox', { name: 'Document type', exact: true });
  await expect(typePicker).toHaveValue('Exam');
  await typePicker.selectOption({ label: 'Marking guide browser test' });
  await page.getByRole('button', { name: 'Done', exact: true }).click();
  await page.getByLabel('Mandatory task sequence (Aufgabenstellung)').fill('Geography, grade 5: continents.');
  await page.getByRole('button', { name: 'Save plan', exact: true }).click();
  await expect(page.getByText('Plan saved.', { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByLabel('Mandatory task sequence (Aufgabenstellung)')).toHaveValue('Geography, grade 5: continents.');
  const saved = await (await page.request.get('/api/documents/' + doc.id)).json();
  expect(saved.settings.brief.documentType.title).toBe('Marking guide browser test');
  expect(saved.settings.brief.documentType.audience).toBe('teacher');
  expect(saved.settings.brief.documentType.guidance).toContain('exact model answers');
  await page.getByLabel('Document actions').click();
  await page.getByRole('button', { name: 'Manage document types', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Marking guide browser test', exact: true })).toBeVisible();
});

test('type table filters, sorts, selects and pages through reusable types', async ({ page }) => {
  const items = Array.from({ length: 13 }, (_, index) => ({
    id: '00000000-0000-4000-8000-' + String(index + 1).padStart(12, '0'),
    title: 'Template ' + (index + 1),
    guidance: 'Reusable guidance for this template.',
    audience: index % 2 ? 'teacher' : 'student',
    updated: new Date(Date.UTC(2026, 11, index + 1)).toISOString(),
    archived: false,
    edit: 0,
  }));
  await page.route('**/api/document-types', (route) => route.fulfill({ json: items }));
  await page.goto('/?view=types&lang=en');
  const table = page.getByRole('table');
  const records = table.locator('tbody .studio-table-record');
  await expect(records).toHaveCount(10);
  await table.getByRole('checkbox', { name: 'Select this page' }).check();
  await expect(page.getByRole('group', { name: 'Selected document type actions' })).toBeInViewport();
  await page.getByRole('button', { name: 'Next page' }).click();
  await expect(records).toHaveCount(3);
  await expect(page.getByText('10 of 13 selected')).toBeVisible();
  await expect(table.getByRole('checkbox', { name: 'Select this page' })).not.toBeChecked();
  await page.getByRole('button', { name: 'Sort', exact: true }).click();
  await page.getByRole('menuitemradio', { name: 'Recently updated' }).click();
  await expect(records.first()).toHaveText('Template 13');
  await table.getByRole('button', { name: 'Updated', exact: true }).click();
  await expect(records.first()).toHaveText('Template 1');
  await page.getByRole('button', { name: 'View', exact: true }).click();
  await page.getByRole('menuitemcheckbox', { name: 'Reusable guidance' }).click();
  await expect(table.getByRole('columnheader', { name: 'Reusable guidance' })).toHaveCount(0);
  await page.getByRole('combobox', { name: 'Filter by output' }).selectOption('teacher');
  await expect(records).toHaveCount(6);
  await page.getByRole('searchbox', { name: 'Search type names' }).fill('Template 12');
  await expect(records).toHaveText(['Template 12']);
  await page.getByRole('button', { name: 'View', exact: true }).click();
  await page.getByRole('menuitemcheckbox', { name: 'Show selected' }).click();
  await expect(page.getByText('No matching document types.')).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await page.getByRole('combobox', { name: 'Rows per page' }).selectOption({ label: '20' });
  await expect(records).toHaveCount(13);
});

test('selected types download together and bulk delete keeps failed types selected for retry', async ({ page }) => {
  const prefix = 'Auswahl ' + randomUUID().slice(0, 8);
  const templates = [
    { title: prefix + ' A', guidance: 'Keep this example.\nUse the selected source.', audience: 'student' },
    { title: prefix + ' B', guidance: 'Bewerte die Lösungen.', audience: 'teacher' },
  ];
  const [first, second] = await Promise.all(templates.map(async (data) =>
    (await page.request.post('/api/document-types', { data })).json(),
  ));
  let failOnce = true;
  await page.route('**/api/document-types/' + second.id, (route) => {
    if (failOnce && route.request().method() === 'PATCH') {
      failOnce = false;
      return route.fulfill({ status: 503, json: { message: 'Temporary test failure' } });
    }
    return route.continue();
  });
  await page.goto('/?view=types&lang=en');
  const bar = page.getByRole('group', { name: 'Selected document type actions' });
  await expect(bar).toHaveCount(0);
  const search = page.getByRole('searchbox', { name: 'Search type names' });
  await search.fill(first.title);
  await page.getByRole('checkbox', { name: first.title }).check();
  await search.fill(second.title);
  await page.getByRole('checkbox', { name: second.title }).check();
  await expect(bar.getByText('2 selected')).toBeVisible();
  await expect(bar.getByText('1 outside filters')).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(bar).toBeInViewport();
  const downloadPromise = page.waitForEvent('download');
  await bar.getByRole('button', { name: 'Export JSON' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('classroom-studio-document-types.json');
  expect(JSON.parse(await readFile(await download.path(), 'utf8'))).toEqual(templates);

  await bar.getByRole('button', { name: 'Delete selected types' }).click();
  const dialog = page.getByRole('dialog', { name: 'Delete selected types' });
  await expect(dialog.getByRole('listitem')).toHaveText(templates.map(({ title }) => title));
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await expect(bar.getByText('2 selected')).toBeVisible();
  await bar.getByRole('button', { name: 'Delete selected types' }).click();
  await dialog.getByRole('button', { name: 'Delete selected types' }).click();
  await expect(dialog.getByRole('alert')).toContainText('Deleted 1 of 2. The remaining types are still selected.');
  await expect(dialog.getByRole('listitem')).toHaveText([second.title]);
  expect((await (await page.request.get('/api/document-types')).json()).map(({ id }) => id)).not.toContain(first.id);
  await dialog.getByRole('button', { name: 'Delete selected types' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(bar).toHaveCount(0);
  await expect(page.getByRole('checkbox', { name: second.title, exact: true })).toHaveCount(0);
  const remaining = await (await page.request.get('/api/document-types')).json();
  expect(remaining.map(({ id }) => id)).not.toContain(second.id);
});
