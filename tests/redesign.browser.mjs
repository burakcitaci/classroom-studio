import { expect, test } from '@playwright/test';
import { ensureDocumentTypes } from './type-fixtures.mjs';
import { readFile } from 'node:fs/promises';
test.beforeEach(async ({ request }) => {
  await ensureDocumentTypes(request);
});

async function draftDocument(page, title = 'Ecosystems quiz') {
  const doc = await (await page.request.post('/api/documents', { data: { kind: 'Quiz' } })).json();
  const draft = {
    title,
    instructions: 'Answer each question.',
    teacherNotes: '',
    warnings: [],
    evidence: [],
    sections: [
      {
        id: crypto.randomUUID(),
        title: 'Food chains',
        instructions: '',
        questions: [
          {
            id: crypto.randomUUID(),
            prompt: 'Name a producer.',
            points: 2,
            lines: 2,
            answer: 'Grass.',
            rubric: 'One plant.',
            citations: [],
          },
          {
            id: crypto.randomUUID(),
            prompt: 'Name a decomposer.',
            points: 3,
            lines: 2,
            answer: 'Fungi.',
            rubric: 'One decomposer.',
            citations: [],
          },
        ],
      },
    ],
  };
  expect(
    (
      await page.request.patch('/api/documents/' + doc.id, {
        data: {
          edit: doc.edit,
          settings: { ...doc.settings, brief: { ...doc.settings.brief, brief: 'A quiz about ecosystems.' } },
          draft,
        },
      })
    ).ok(),
  ).toBe(true);
  return doc.id;
}

test('workspace tabs support arrow keys and audit drawer restores focus', async ({ page }, info) => {
  const id = await draftDocument(page);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/?document=' + id + '&view=editor&lang=en');
  const tabs = page.getByRole('tablist');
  await expect(tabs.getByRole('tab')).toHaveCount(4);
  const editor = tabs.getByRole('tab', { name: 'Editor', exact: true });
  await editor.focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.getByRole('tab', { name: 'History' })).toBeFocused();
  await expect(page.getByRole('tabpanel')).toHaveAttribute('aria-labelledby', 'tab-history');
  await page.keyboard.press('Home');
  await expect(tabs.getByRole('tab', { name: 'Plan', exact: true })).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowRight');
  const audit = page.getByRole('button', { name: 'Generation audit', exact: true });
  await audit.click();
  await expect(page.getByRole('dialog', { name: 'Generation audit', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Generation audit', exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(audit).toBeFocused();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.screenshot({ path: info.outputPath('redesigned-editor-desktop.png'), animations: 'disabled' });
  await page.getByRole('button', { name: 'Move question down', exact: true }).first().click();
  await expect(page.getByLabel('Task stem for students (Aufgabenstellung)', { exact: true }).first()).toHaveValue('Name a decomposer.');
  await page.locator('.question').nth(1).getByRole('button', { name: 'Save & close' }).click();
  await page.getByRole('button', { name: 'Save version', exact: true }).click();
  await expect(page.getByText('Version 1 saved.', { exact: true })).toBeVisible();
  await tabs.getByRole('tab', { name: 'History' }).click();
  await page.getByRole('button', { name: 'Compare with current', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Compare versions', exact: true })).toBeVisible();
  await expect(tabs.getByRole('tab', { name: 'History' })).toHaveAttribute('aria-selected', 'true');
  await tabs.getByRole('tab', { name: 'Plan', exact: true }).click();
  await expect(tabs.getByRole('tab', { name: 'Plan', exact: true })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('heading', { name: 'Source materials & reference horizon' })).toBeVisible();
});

test('mobile sheet and status filters remain usable at narrow widths', async ({ page }, info) => {
  const id = await draftDocument(page, 'Mobile ecology quiz');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?view=documents&lang=en');
  await page.getByLabel('Filter by status', { exact: true }).selectOption('Draft');
  await expect(page.getByRole('table').getByRole('button', { name: /^Mobile ecology quiz/ })).toBeVisible();
  const clear = page.getByRole('button', { name: 'Clear filters', exact: true });
  await clear.click();
  await expect(clear).toHaveCount(0);
  await expect(page.getByRole('table')).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: info.outputPath('redesigned-documents-mobile.png'),
    fullPage: true,
    animations: 'disabled',
  });
  await expect(page.getByRole('main').getByRole('button', { name: 'Document types', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Open menu', exact: true }).click();
  const sheet = page.getByRole('dialog', { name: 'Workspace', exact: true });
  await expect(sheet.getByRole('navigation').getByRole('button')).toHaveText([
    'Knowledge base', 'Today', 'Classes', 'Documents', 'Document types', 'Assessments', 'AI activity',
  ]);
  await expect(sheet.getByRole('combobox', { name: 'Interface language', exact: true })).toBeVisible();
  await page.screenshot({ path: info.outputPath('redesigned-navigation-mobile.png'), animations: 'disabled' });
  await sheet.getByRole('button', { name: 'Classes', exact: true }).click();
  await expect(sheet).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Classes', exact: true })).toBeVisible();
  await page.goto('/?document=' + id + '&view=editor&lang=en');
  for (const width of [390, 320, 800, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await expect(page.getByRole('button', { name: 'Open menu', exact: true })).toHaveCount(0);
});

test('both libraries render Spartan’s table components and preserve keyboard scrolling', async ({ page }, info) => {
  await draftDocument(page, 'Ecosystems and the flow of energy through a food web');
  await page.setViewportSize({ width: 800, height: 900 });
  await page.goto('/?view=documents&lang=de');
  const table = page.getByRole('table');
  await expect(table.getByRole('columnheader')).toHaveCount(6);
  const cell = table.getByRole('cell').first();
  await expect(table).toHaveClass(/\bspartan-table\b/);
  await expect(table).toHaveCSS('caption-side', 'bottom');
  await expect(table.locator('thead')).toHaveClass(/\bspartan-table-header\b/);
  await expect(table.locator('tbody')).toHaveClass(/\bspartan-table-body\b/);
  await expect(table.getByRole('row').last()).toHaveClass(/\bspartan-table-row\b/);
  await expect(cell).toHaveClass(/\bspartan-table-cell\b/);
  await expect(cell).toHaveCSS('white-space', 'nowrap');
  const headers = table.getByRole('columnheader');
  await expect(headers.first()).toHaveClass(/\bspartan-table-head\b/);
  await expect(headers.first()).toHaveCSS('text-align', 'center');
  await expect(headers.nth(1)).toHaveCSS('text-align', 'start');
  await expect(table.getByRole('columnheader', { name: 'Aktualisiert' })).toHaveCSS('text-align', 'end');
  const search = page.getByRole('searchbox');
  const tableRegion = page.getByRole('region', { name: /^Alle Dokumente/ });
  await expect(tableRegion).toHaveClass(/\bspartan-table-container\b/);
  await expect(tableRegion).toHaveCSS('border-bottom-width', '1px');
  await expect(tableRegion.getByRole('searchbox')).toHaveCount(0);
  const searchBounds = await search.boundingBox();
  const regionBounds = await tableRegion.boundingBox();
  expect(searchBounds.y + searchBounds.height).toBeLessThan(regionBounds.y);
  await expect(page.getByText(/^\d+ auf dieser Seite$/)).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: info.outputPath('documents-de-tablet.png'), animations: 'disabled' });
  await page.setViewportSize({ width: 320, height: 850 });
  const scrollRegion = page.getByRole('region', { name: /^Alle Dokumente/ });
  await scrollRegion.focus();
  await expect(scrollRegion).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => scrollRegion.evaluate((region) => region.scrollLeft)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);

  await page.setViewportSize({ width: 800, height: 900 });
  await page.goto('/?view=types&lang=en');
  await expect(table.getByRole('columnheader')).toHaveText(['', 'Type name', 'Output', 'Reusable guidance', 'Updated', 'Actions']);
  await expect(table.locator('.studio-table-record-label').first()).toHaveCSS('white-space', 'nowrap');
  await expect(table).toHaveClass(/\bspartan-table\b/);
  await expect(table).toHaveCSS('caption-side', 'bottom');
  await expect(table.getByRole('columnheader').first()).toHaveClass(/\bspartan-table-head\b/);
  await expect(cell).toHaveClass(/\bspartan-table-cell\b/);
  const heading = await page.getByRole('heading', { name: 'Document types', exact: true }).boundingBox();
  const action = await page.getByRole('button', { name: 'Create type', exact: true }).boundingBox();
  expect(action.y).toBeLessThan(heading.y + heading.height);
  const rowsPerPage = page.getByRole('combobox', { name: 'Rows per page' });
  const nextTypePage = page.getByRole('button', { name: 'Next page' });
  expect((await rowsPerPage.boundingBox()).height).toBeCloseTo((await nextTypePage.boundingBox()).height, 1);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: info.outputPath('document-types-tablet.png'), animations: 'disabled' });
  await page.setViewportSize({ width: 390, height: 844 });
  expect((await rowsPerPage.boundingBox()).height).toBeCloseTo((await nextTypePage.boundingBox()).height, 1);
  const type = table.locator('.studio-table-record').first();
  await type.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(type).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test('document search retries the requested page and recovers when that page disappears', async ({ page }) => {
  const id = await draftDocument(page, 'Pagination recovery fixture');
  const result = await (await page.request.get('/api/documents/search?query=Pagination+recovery+fixture&page=1')).json();
  const item = result.items.find((row) => row.id === id);
  let pageTwoRequests = 0;
  await page.route('**/api/documents/search?*', (route) => {
    const number = new URL(route.request().url()).searchParams.get('page');
    if (number === '1') return route.fulfill({ json: { items: [item], hasMore: pageTwoRequests < 2 } });
    pageTwoRequests++;
    if (pageTwoRequests === 1) return route.fulfill({ status: 503, json: { message: 'Fixture unavailable' } });
    return route.fulfill({ json: { items: [], hasMore: false } });
  });
  await page.goto('/?view=documents&lang=en');
  await page.getByRole('button', { name: 'Next page' }).click();
  await page.getByRole('button', { name: 'Retry' }).click();
  await expect(page.getByRole('button', { name: /^Pagination recovery fixture/ })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Next page' })).toHaveCount(0);
  expect(pageTwoRequests).toBe(2);
});

test('document type refresh distinguishes unavailable data from a stale list', async ({ page }) => {
  const staleNotice = 'Showing the last loaded types.';
  let fail = true;
  await page.route('**/api/document-types', (route) =>
    fail ? route.fulfill({ status: 503, json: { message: 'Fixture unavailable' } }) : route.continue(),
  );
  await page.goto('/?view=types&lang=en');
  const alert = page.locator('.studio-table-panel').getByRole('alert');
  await expect(alert).toContainText('Could not load document types.');
  await expect(alert).not.toContainText(staleNotice);
  await expect(page.getByText(/^No document types yet/)).toHaveCount(0);
  const refresh = async () => {
    await page.getByRole('button', { name: 'View', exact: true }).click();
    await page.getByRole('menuitem', { name: 'Refresh types' }).click();
  };
  fail = false;
  await refresh();
  const table = page.getByRole('table');
  await expect(table).toBeVisible();
  await expect(alert).toHaveCount(0);
  fail = true;
  await refresh();
  await expect(alert).toContainText(staleNotice);
  await expect(table).toBeVisible();
});

test('document type refresh preserves a previously loaded empty result', async ({ page }) => {
  let fail = false;
  await page.route('**/api/document-types', (route) =>
    fail ? route.fulfill({ status: 503, json: { message: 'Fixture unavailable' } }) : route.fulfill({ json: [] }),
  );
  await page.goto('/?view=types&lang=en');
  const empty = page.getByText(/^No document types yet/);
  await expect(empty).toBeVisible();
  const refresh = async () => {
    await page.getByRole('button', { name: 'View', exact: true }).click();
    await page.getByRole('menuitem', { name: 'Refresh types' }).click();
  };
  fail = true;
  await refresh();
  const alert = page.locator('.studio-table-panel').getByRole('alert');
  await expect(alert).toContainText('Showing the last loaded types.');
  await expect(empty).toBeVisible();
  fail = false;
  await refresh();
  await expect(alert).toHaveCount(0);
  await expect(empty).toBeVisible();
});

test('Helm actions and fields share the theme across Classes and Document Types', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/?lang=en');
  const createClass = page.getByRole('button', { name: 'Create class', exact: true });
  await expect(createClass).toHaveAttribute('data-slot', 'button');
  await expect(createClass).toHaveAttribute('data-variant', 'default');
  const primaryColor = await createClass.evaluate((button) => getComputedStyle(button).backgroundColor);

  await page.goto('/?view=types&lang=en');
  const createType = page.getByRole('button', { name: 'Create type', exact: true });
  await expect(createType).toHaveCSS('background-color', primaryColor);
  await page.keyboard.press('Tab');
  await createType.focus();
  await expect(createType).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByLabel('Type name')).toHaveAttribute('data-slot', 'input');
  await expect(dialog.getByLabel('Output')).toHaveAttribute('data-slot', 'native-select');
  await expect(dialog.getByLabel('Reusable guidance')).toHaveAttribute('data-slot', 'textarea');
  await expect(dialog.getByRole('button', { name: 'Save type', exact: true })).toBeDisabled();
  await page.keyboard.press('Escape');
  await expect(createType).toBeFocused();
});

test('generation explains the locked plan and model errors provide retry', async ({ page }) => {
  const id = await draftDocument(page);
  let calls = 0;
  await page.route('**/api/status', (route) => route.fulfill({ json: { provider: 'ollama' } }));
  await page.route('**/api/models', (route) => {
    calls++;
    return calls === 1
      ? route.fulfill({ status: 503, json: { message: 'Ollama is offline' } })
      : route.fulfill({ json: ['llama3.1:8b'] });
  });
  await page.goto('/?document=' + id + '&view=brief&lang=en');
  await page.getByText('Change drafting model / review strictness', { exact: true }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'Ollama is offline' })).toBeVisible();
  await page.getByRole('button', { name: 'Retry', exact: true }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'Ollama is offline' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Edit plan', exact: true }).click();
  const generate = page.getByRole('button', { name: 'Generate new draft', exact: true });
  await expect(generate).toBeDisabled();
  await expect(generate).toHaveAccessibleDescription('Save the plan to enable generation.');
});

test('mobile review setup requires confirmation before requesting Gemini', async ({ page }) => {
  const id = await draftDocument(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route('**/api/status', (route) => route.fulfill({ json: { provider: 'ollama', geminiReview: false } }));
  await page.route('**/api/models/gemini', (route) => {
    expect(route.request().postDataJSON()).toEqual({ model: 'gemini-test', key: 'synthetic-key' });
    return route.fulfill({ json: { geminiReview: true, geminiModel: 'gemini-test' } });
  });
  await page.route('**/api/models', (route) => route.fulfill({ json: ['local-drafter', 'local-reviewer'] }));
  await page.route('**/api/documents/' + id + '/jobs', (route) =>
    route.fulfill({ status: 400, json: { message: 'Test request captured' } }),
  );
  await page.goto('/?document=' + id + '&view=brief&lang=de');
  await page.getByText('Entwurfsmodell und Prüfstufe ändern', { exact: true }).click();
  await page.getByRole('combobox', { name: 'Ollama-Modell', exact: true }).selectOption('local-drafter');
  const mode = page.getByRole('combobox', { name: 'Prüfmodus' });
  await expect(mode).toHaveValue('standard');
  await expect(mode.locator('option[value="gemini"]')).toHaveCount(0);
  await page.locator('summary').getByText('Gemini verbinden', { exact: true }).click();
  await page.getByLabel('Gemini-Modell-ID', { exact: true }).fill('gemini-test');
  const apiKey = page.getByLabel('Gemini-API-Schlüssel', { exact: true });
  await apiKey.fill('synthetic-key');
  await page.getByRole('button', { name: 'Gemini verbinden', exact: true }).click();
  await expect(page.getByRole('status').filter({ hasText: 'gemini-test' })).toBeVisible();
  await expect(apiKey).toHaveValue('');
  await mode.selectOption('local');
  const reviewer = page.getByRole('combobox', { name: /Ollama-Modell für die Quellenprüfung/ });
  await expect(reviewer).toHaveValue('local-reviewer');
  const modeBounds = await mode.boundingBox();
  const reviewerBounds = await reviewer.boundingBox();
  expect(reviewerBounds.y).toBeGreaterThan(modeBounds.y + modeBounds.height);
  expect(reviewerBounds.width).toBeCloseTo(modeBounds.width);
  const consent = page.getByRole('checkbox', { name: /an Gemini senden/ });
  await expect(consent).toHaveCount(0);
  await mode.selectOption('gemini');
  const button = page.getByRole('button', { name: 'Entwurf mit Prüfung erstellen', exact: true });
  await expect(button).toBeDisabled();
  await consent.check();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  const request = page.waitForRequest((req) => req.url().endsWith('/jobs') && req.method() === 'POST');
  await button.click();
  expect((await request).postDataJSON().settings.review).toEqual({ localModel: 'local-reviewer', gemini: true });
});

test('classes open from the shared table and timeline actions keep lesson context', async ({ page }, info) => {
  const classroom = await (
    await page.request.post('/api/classes', {
      data: { title: '9B Biology', subject: 'Biology', grade: 'Year 9', schoolYear: '2026–27', language: 'en' },
    })
  ).json();
  const dateAfter = (days) => new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);
  for (const [title, date] of [
    ['Lab ideas', null],
    ['Field study', dateAfter(4)],
    ['Ecosystems', dateAfter(2)],
  ]) {
    expect((await page.request.post('/api/classes/' + classroom.id + '/lessons', { data: { title, date } })).ok()).toBe(
      true,
    );
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/?lang=en');
  const classLink = page.getByRole('table').getByRole('button', { name: '9B Biology', exact: true });
  await expect(classLink).toBeVisible();
  await page.screenshot({ path: info.outputPath('redesigned-classes-desktop.png'), animations: 'disabled' });
  await classLink.click();
  await expect(page.locator('.lesson-label strong')).toHaveText(['Ecosystems', 'Field study', 'Lab ideas']);
  await page.locator('.lesson-row').filter({ hasText: 'Ecosystems' }).click();
  await page.goto('/?view=documents&lang=en');
  await page.getByRole('button', { name: 'Create document', exact: true }).click();
  const createDialog = page.getByRole('dialog');
  await createDialog.getByText('Choose a location (optional)', { exact: true }).click();
  await createDialog.getByRole('combobox', { name: 'Class', exact: true }).selectOption({ label: '9B Biology' });
  const lessonPicker = createDialog.getByRole('combobox', { name: 'Lesson', exact: true });
  await expect(lessonPicker).toBeVisible();
  await lessonPicker.selectOption({ label: 'Ecosystems' });
  await page.getByRole('dialog').getByRole('button', { name: 'Create document', exact: true }).click();
  await expect(page).toHaveURL(/[?&]document=/);
  await expect(page.locator('.current-crumb')).toContainText('Ecosystems');
  const id = new URL(page.url()).searchParams.get('document');
  const doc = await (await page.request.get('/api/documents/' + id)).json();
  expect(doc.context.classId).toBe(classroom.id);
  expect(doc.context.lessonTitle).toBe('Ecosystems');
  await page.goto('/?view=documents&lang=en');
  await expect(page.getByRole('heading', { name: 'Documents', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Create document', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Try a sample exam' })).toBeVisible();
});

test('classes use the shared selection bar to archive and reopen multiple classes', async ({ page }) => {
  const prefix = 'Shared table classes ' + crypto.randomUUID().slice(0, 8);
  for (const suffix of ['A', 'B']) {
    const response = await page.request.post('/api/classes', {
      data: { title: prefix + ' ' + suffix, subject: 'Biology', grade: 'Year 9', schoolYear: '', language: 'en' },
    });
    expect(response.ok()).toBe(true);
  }
  await page.goto('/?lang=en');
  const table = page.getByRole('table');
  await page.getByRole('searchbox', { name: 'Search classes' }).fill(prefix);
  await expect(table.locator('tbody tr')).toHaveCount(2);
  const selectPage = table.getByRole('checkbox', { name: 'Select this page' });
  await selectPage.check();
  const bar = page.getByRole('group', { name: 'Selected class actions' });
  await bar.getByRole('button', { name: 'Archive selected classes' }).click();
  await expect(page.getByRole('dialog').getByRole('listitem')).toHaveText([prefix + ' A', prefix + ' B']);
  await page.getByRole('dialog').getByRole('button', { name: 'Archive selected classes' }).click();
  await expect(page.getByRole('heading', { name: 'No matching classes' })).toBeVisible();
  await page.getByRole('button', { name: /^Archived/ }).click();
  await expect(table.locator('tbody tr')).toHaveCount(2);
  await selectPage.check();
  await bar.getByRole('button', { name: 'Reopen selected classes' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Reopen selected classes' }).click();
  await expect(page.getByRole('heading', { name: 'No archived classes here' })).toBeVisible();
});

test('documents use shared sorting, page size and export for selected documents', async ({ page }) => {
  const prefix = 'Shared table documents ' + crypto.randomUUID().slice(0, 8);
  await draftDocument(page, prefix + ' A');
  await draftDocument(page, prefix + ' B');
  await page.goto('/?view=documents&lang=en');
  await page.getByRole('searchbox', { name: 'Search documents' }).fill(prefix);
  const table = page.getByRole('table');
  await expect(table.locator('.studio-table-record-label > span')).toHaveText([prefix + ' B', prefix + ' A']);
  await table.getByRole('button', { name: 'Document', exact: true }).click();
  await expect(table.locator('.studio-table-record-label > span')).toHaveText([prefix + ' A', prefix + ' B']);
  const request = page.waitForRequest((req) => new URL(req.url()).searchParams.get('pageSize') === '20');
  await page.getByRole('combobox', { name: 'Rows per page' }).selectOption({ label: '20' });
  expect(new URL((await request).url()).searchParams.get('sort')).toBe('title');
  await table.getByRole('checkbox', { name: 'Select this page' }).check();
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('group', { name: 'Selected document actions' }).getByRole('button', { name: 'Export JSON' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('classroom-studio-documents.json');
  const exported = JSON.parse(await readFile(await download.path(), 'utf8'));
  expect(exported.map(({ draft }) => draft.title)).toEqual([prefix + ' A', prefix + ' B']);

  const label = 'Delete selected documents';
  let failOnce = true;
  await page.route('**/api/documents/' + exported[1].id + '*', (route) => {
    if (failOnce && route.request().method() === 'DELETE') {
      failOnce = false;
      return route.fulfill({ status: 503, json: { message: 'Temporary test failure' } });
    }
    return route.continue();
  });
  await page.getByRole('button', { name: label }).click();
  const dialog = page.getByRole('dialog', { name: label });
  await expect(dialog.getByRole('listitem')).toHaveCount(2);
  await dialog.getByRole('button', { name: label }).click();
  await expect(dialog.getByRole('alert')).toBeVisible();
  await expect(dialog.getByRole('listitem')).toHaveCount(1);
  await expect(
    page.getByText('Some selected records could not be deleted. See the dialog for details.'),
  ).toBeVisible();
  await dialog.getByRole('button', { name: label }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.getByText('Selected records deleted.')).toBeVisible();
  await expect(table.getByRole('row').filter({ hasText: prefix })).toHaveCount(0);
  for (const item of exported) expect((await page.request.get('/api/documents/' + item.id)).status()).toBe(404);
});

test('roster deletion releases an empty class while the populated class stays selected', async ({ page }) => {
  const title = 'Deletion scope ' + crypto.randomUUID().slice(0, 8);
  const create = async suffix => {
    const response = await page.request.post('/api/classes', {
      data: { title: title + suffix, subject: 'History', grade: '10' },
    });
    expect(response.ok()).toBe(true);
    return response.json();
  };
  const full = await create(' Full');
  await create(' Empty');
  const path = '/api/classes/' + full.id + '/students';
  for (const name of ['Avery', 'Kim']) expect((await page.request.post(path, { data: { name } })).ok()).toBe(true);
  await page.goto('/?lang=en');
  await page.getByRole('searchbox', { name: 'Search classes' }).fill(title);
  const rows = page.getByRole('row').filter({ hasText: title });
  await expect(rows).toHaveCount(2);
  const select = page.getByRole('checkbox', { name: 'Select this page' });
  const dialog = page.getByRole('dialog');
  async function deleteSelection(label) {
    await select.check();
    await page.getByRole('button', { name: label }).click();
    await expect(dialog.getByRole('listitem')).toHaveCount(2);
    await dialog.getByRole('button', { name: label }).click();
  }
  await deleteSelection('Delete selected classes');
  await expect(dialog.getByRole('alert')).toBeVisible();
  await expect(dialog.getByRole('listitem')).toContainText('archive the class');
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await expect(rows).toHaveCount(1);
  await expect(rows.getByRole('checkbox')).toBeChecked();
  await page.goto('/?class=' + full.id + '&lang=en');
  await page.getByRole('button', { name: 'Students', exact: true }).click();
  await expect(page.getByRole('row').filter({ hasText: /Avery|Kim/ })).toHaveCount(2);
  await deleteSelection('Delete selected students');
  await expect(dialog).toHaveCount(0);
  expect(await (await page.request.get(path)).json()).toEqual([]);
});
