import { expect, test } from '@playwright/test';
import { ensureDocumentTypes } from './type-fixtures.mjs';
test.beforeEach(async ({ request }) => {
  await ensureDocumentTypes(request);
});
import { readFile } from 'node:fs/promises';
import { pdf, readZip, word } from './fixtures.mjs';

test('complete assessment workflow survives reload and keeps teacher content out of student exports', async ({
  page,
}) => {
  const faults = [];
  page.on('pageerror', (error) => faults.push(error.message));
  await page.goto('/?view=documents');
  await expect(page.getByRole('heading', { name: 'Documents', exact: true })).toBeVisible();
  await expect(page.getByText('Demo mode', { exact: true }).filter({ visible: true })).toBeVisible();
  await page.goto('/?view=documents&lang=en');
  await page.getByRole('button', { name: 'Create document', exact: true }).click();
  await page
    .getByRole('dialog')
    .getByRole('combobox', { name: /^Document type/ })
    .selectOption({ label: 'Exam' });
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('dialog').getByRole('button', { name: 'Create document' }).click();
  await page
    .getByLabel('Mandatory task sequence (Aufgabenstellung)')
    .fill('A biology exam on ecosystems, food chains, fungi and pollination.');
  await page.getByText('Advanced settings', { exact: true }).click();
  await page.getByRole('radio', { name: /Basic/ }).check();
  await page.getByRole('button', { name: 'Abitur · 80 points · 240 min' }).click();
  await page.getByRole('button', { name: 'Save plan', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Generate exam draft' })).toBeDisabled();

  const materials = await readFile('fixtures/teaching-notes.txt');
  const exam = await readFile('fixtures/sample-exam.txt', 'utf8');
  await page.getByLabel('Upload source files').setInputFiles([
    { name: 'Teaching materials.txt', mimeType: 'text/plain', buffer: materials },
    {
      name: 'Format example.docx',
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      buffer: await word(exam),
    },
    { name: 'Scanned handout.pdf', mimeType: 'application/pdf', buffer: pdf() },
  ]);
  await expect(page.getByText('Indexed', { exact: true })).toHaveCount(2);
  await expect(page.getByText('No selectable text found.', { exact: false })).toBeVisible();
  await page.getByLabel('Source use Scanned handout.pdf').selectOption({ label: 'Ignore' });
  await expect(page.getByLabel('Source use Scanned handout.pdf')).toHaveValue('');
  await expect(page.getByLabel('Source use Format example.docx').locator('option')).toHaveCount(2);
  await expect(page.getByLabel('Source use Teaching materials.txt')).toHaveValue('content');
  await page.locator('.source-card').filter({ hasText: 'Teaching materials.txt' }).getByRole('button', { name: 'Preview extracted text' }).click();
  await expect(page.getByText('arrows show the direction of energy transfer', { exact: false }).first()).toBeVisible();
  await page.getByText('More ways to add materials', { exact: true }).click();
  await page.getByRole('button', { name: 'Paste notes' }).click();
  await page
    .getByLabel('Teaching notes', { exact: true })
    .fill('Mention energy transfer, producers, and the role of fungi.');
  await page.getByRole('tab', { name: 'Editor', exact: true }).click();
  await page.getByRole('tab', { name: 'Plan', exact: true }).click();
  await page.getByText('More ways to add materials', { exact: true }).click();
  await expect(page.getByLabel('Teaching notes', { exact: true })).toHaveValue(
    'Mention energy transfer, producers, and the role of fungi.',
  );
  await page.getByRole('button', { name: 'Add notes' }).click();
  await expect(page.getByText('Pasted notes', { exact: true })).toBeVisible();
  const documentId = new URL(page.url()).searchParams.get('document');
  const documentUrl = '/api/documents/' + documentId;
  await expect.poll(async () => (await (await page.request.get(documentUrl)).json()).settings.sources.length).toBe(3);
  const current = await (await page.request.get(documentUrl)).json();
  const sources = current.settings.sources.map((source) => ({
    ...source,
    role: current.sources.find((item) => item.id === source.id)?.name === 'Teaching materials.txt'
      ? 'stimulus'
      : current.sources.find((item) => item.id === source.id)?.name === 'Format example.docx'
        ? 'format'
        : source.role,
  }));
  expect((await page.request.patch(documentUrl, { data: { edit: current.edit, settings: { ...current.settings, sources }, draft: current.draft } })).ok()).toBe(true);
  await page.reload();
  await page.getByText('Advanced settings', { exact: true }).click();
  await page.getByRole('radio', { name: /Graph/ }).check();
  await page.getByRole('button', { name: 'Generate exam draft' }).click();
  await expect(page.locator('[data-sonner-toast]').getByText('Progress is saved.', { exact: false })).toBeVisible();
  await page.reload();
  await expect(page.locator('[data-sonner-toast]').getByText('Progress is saved.', { exact: false })).toBeVisible();
  await page.locator('[data-sonner-toast]').getByRole('button', { name: 'Open editor' }).click();
  await expect(page.getByRole('heading', { name: 'Prüfungsentwurf & Erwartungshorizont' })).toBeVisible();
  await expect(page.locator('.teacher-fields .evidence')).toHaveCount(0);
  await expect(page.locator('.task-source-picker').first()).toBeVisible();

  await page.getByLabel('General student instructions (Bearbeitungshinweise)').fill('Answer every question in your own words.');
  await page.getByLabel('Task stem for students (Aufgabenstellung)').first().fill('Write an example of a food chain and name its producer.');
  if (!await page.getByLabel('Expected answers', { exact: true }).count()) {
    await page.getByRole('button', { name: 'Edit answer' }).first().click();
  }
  await page.getByLabel('Expected answers', { exact: true }).first().fill('PRIVATE_ANSWER_BROWSER');
  await page.getByLabel('Scoring note').first().fill('PRIVATE_RUBRIC_BROWSER');
  await page.getByLabel('Private teacher notes').fill('PRIVATE_NOTES_BROWSER');
  await page.getByRole('button', { name: 'Move question down' }).first().click();
  await page.locator('.question').nth(1).getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByText('Saved locally', { exact: false })).toBeVisible();
  await page.getByRole('tab', { name: 'History', exact: true }).click();
  await page.getByRole('button', { name: 'Compare with current', exact: true }).first().click();
  await expect(page.getByText('Reordered', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('Question · Answer · Scoring', { exact: false })).toBeVisible();
  await expect(page.getByText('Answer every question in your own words.', { exact: true })).toBeVisible();

  await page.getByRole('tab', { name: 'Editor', exact: true }).click();
  await page.getByRole('button', { name: 'Save version' }).click();
  await expect(page.getByText('Version 1.1 saved.')).toBeVisible();
  await expect(
    page.locator('[data-sonner-toast][data-type="success"]').filter({ hasText: 'Version 1.1 saved.' }),
  ).toBeVisible();
  await expect(page.locator('main > .message.good')).toHaveCount(0);
  const headerActions = page.locator('.document-header');
  await expect(page.getByLabel('Document actions')).toBeVisible();
  await expect(headerActions.locator('.exam-export-menu > summary')).toBeVisible();
  const previewButton = page.getByRole('button', { name: 'Preview print layout', exact: true });
  await previewButton.click();
  const previewSheet = page.getByRole('dialog', { name: 'Preview the student copy' });
  const preview = previewSheet.frameLocator('iframe');
  await expect(preview.getByRole('button', { name: 'Print / save as PDF' })).toBeVisible();
  await expect(preview.locator('body')).not.toContainText(/PRIVATE_.*_BROWSER/);
  await previewSheet.getByRole('button', { name: 'Close dialog' }).click();
  const confirmation = page.getByLabel(/Acknowledge checks/);
  if (await confirmation.count()) await confirmation.check();
  await page.getByRole('button', { name: 'Approve exam' }).click();
  await expect(page.getByText('Version 1.1 is ready.')).toBeVisible();
  const exportButton = page.locator('.exam-export-menu > summary');
  await exportButton.click();
  await page.getByRole('button', { name: 'More export formats' }).click();
  const exportDialog = page.getByRole('dialog', { name: 'Export document' });
  await expect(exportDialog).toBeVisible();
  for (const copy of ['Student', 'Teacher']) {
    const options = exportDialog.getByRole('region', { name: copy + ' copy' });
    const download = page.waitForEvent('download');
    await options.getByRole('button', { name: 'Download Word', exact: true }).click();
    const file = await download;
    expect(file.suggestedFilename()).toBe('classroom-studio-' + copy.toLowerCase() + '.docx');
    const zip = await readZip(await readFile(await file.path()));
    const allXml = Object.values(zip).join('\n');
    const popupPromise = page.waitForEvent('popup');
    await options.getByRole('button', { name: 'Print preview', exact: true }).click();
    const popup = await popupPromise;
    await expect(popup.getByRole('button', { name: 'Print / save as PDF' })).toBeVisible();
    const html = await popup.content();
    if (copy === 'Teacher') {
      for (const marker of [
        'PRIVATE_ANSWER_BROWSER',
        'PRIVATE_RUBRIC_BROWSER',
        'PRIVATE_NOTES_BROWSER',
        'Teaching materials.txt',
      ]) {
        expect(allXml).toContain(marker);
        expect(html).toContain(marker);
      }
    } else {
      expect(allXml).not.toMatch(/PRIVATE_.*_BROWSER|Format example\.docx|Teacher copy/);
      expect(allXml).toContain('M1 · Teaching materials.txt');
      expect(html).not.toMatch(/PRIVATE_.*_BROWSER|Format example\.docx|Teacher copy/);
      expect(html).toContain('M1 · Teaching materials.txt');
      const printed = await popup.pdf({ preferCSSPageSize: true });
      const mediaBox = /\/MediaBox\s*\[0 0 ([\d.]+) ([\d.]+)\]/.exec(printed.toString('latin1'));
      expect(mediaBox?.slice(1).map(Number).map(Math.round)).toEqual([595, 842]);
    }
    await popup.close();
  }
  await page.keyboard.press('Escape');
  await expect(exportDialog).toBeHidden();
  await expect(exportButton).toBeFocused();

  await page.getByRole('button', { name: 'Generation audit', exact: true }).click();
  await page.getByRole('button', { name: /Draft generation.*Graph.*succeeded/ }).click();
  await expect(page.getByText('assessment-v10')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Open resulting version 1' })).toBeVisible();
  await page
    .locator('.audit-detail .evidence summary')
    .all()
    .then(async (links) => {
      for (const link of links) await link.click();
    });
  await expect(page.locator('.graph-path').first()).toBeVisible();
  await page.getByRole('button', { name: 'Open resulting version 1' }).click();
  await expect(page.getByRole('heading', { name: 'Version history' })).toBeVisible();
  await page.locator('.snapshot').getByRole('button', { name: 'Restore as working draft' }).click();
  await expect(page.getByText('Version 1 restored as a new working revision.')).toBeVisible();
  await expect(page.getByLabel('General student instructions (Bearbeitungshinweise)')).not.toHaveValue('Answer every question in your own words.');
  const restored = await (await page.request.get(documentUrl)).json();
  expect((await page.request.patch(documentUrl, { data: {
    edit: restored.edit, draft: restored.draft, settings: { ...restored.settings, rag: 'Off' },
  } })).ok()).toBe(true);
  await page.reload();
  const oldPrompt = await page.getByLabel('Task stem for students (Aufgabenstellung)').first().inputValue();
  await page.getByRole('button', { name: 'Regenerate question' }).first().click();
  await page.getByRole('button', { name: 'Preview regenerated question' }).first().click();
  await expect(page.getByRole('heading', { name: 'Proposed replacement' })).toBeVisible();
  await expect(page.getByLabel('Task stem for students (Aufgabenstellung)').first()).toHaveValue(oldPrompt);
  await page.getByRole('button', { name: 'Replace question' }).click();
  await expect(page.getByLabel('Task stem for students (Aufgabenstellung)').first()).not.toHaveValue(oldPrompt);
  const replacement = await page.getByLabel('Task stem for students (Aufgabenstellung)').first().inputValue();
  await expect.poll(async () => {
    const id = new URL(page.url()).searchParams.get('document');
    const versions = await (await page.request.get('/api/documents/' + id + '/versions')).json();
    return versions[0]?.draft.sections[0].questions[0].prompt;
  }).toBe(replacement);
  await page.getByRole('tab', { name: 'History', exact: true }).click();
  await expect(page.getByRole('button', { name: /^Preview version \d+\.1$/ })).toBeVisible();
  await page.getByRole('button', { name: 'Generation audit', exact: true }).click();
  const audit = page.getByRole('dialog', { name: 'Generation audit', exact: true });
  await expect(audit.getByText('Question regeneration', { exact: true })).toBeVisible();
  await expect(audit.getByText('Draft generation', { exact: true }).first()).toBeVisible();
  await audit.getByRole('button', { name: 'Close dialog' }).click();
  await expect(page.getByRole('tab', { name: 'History', exact: true })).toHaveAttribute('aria-selected', 'true');
  expect(faults).toEqual([]);
});

test('mobile library and example workspace fit the viewport and automatically select Basic', async ({ page }, info) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?view=documents');
  await expect(page.getByRole('heading', { name: 'Documents', exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await page.screenshot({ path: info.outputPath('mobile-library.png'), fullPage: true });
  await expect(page.getByRole('button', { name: 'Create document', exact: true })).toBeVisible();
  await page.goto('/?view=documents&lang=en');
  await page.getByRole('button', { name: 'Try a sample exam' }).filter({ visible: true }).click();
  await expect(page.getByText('Indexed', { exact: true })).toHaveCount(2);
  await page.getByText('Advanced settings', { exact: true }).click();
  await expect(page.getByRole('radio', { name: /Basic/ })).toBeChecked();
  await expect(page.getByLabel('Source use Sample exam.txt')).toHaveValue('content');
  await expect(page.locator('.source-card').filter({ hasText: 'Sample exam.txt' }).getByText('Match this format')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.screenshot({ path: info.outputPath('desktop-brief.png'), fullPage: true });
  await page
    .getByRole('navigation', { name: 'Workspace' })
    .getByRole('button', { name: 'Documents', exact: true })
    .click();
  await expect(page.getByRole('heading', { name: 'Documents', exact: true })).toBeVisible();
  await page.screenshot({ path: info.outputPath('desktop-library.png'), fullPage: true });
});

test('mobile Plan shows the generation action and links material issues from the generation card', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?view=documents&lang=en');
  await page.getByRole('button', { name: 'Try a sample exam' }).click();
  await expect(page.getByText('Indexed', { exact: true })).toHaveCount(2);
  const action = page.getByRole('button', { name: 'Generate exam draft', exact: true });
  await action.scrollIntoViewIfNeeded();
  await expect(action).toBeInViewport();
  await expect(page.getByText('Selected materials are still processing.')).toHaveCount(0);

  const id = new URL(page.url()).searchParams.get('document');
  let sourceStatus = 'indexing';
  await page.route('**/api/documents/' + id, async (route) => {
    const response = await route.fetch();
    const doc = await response.json();
    const content = doc.settings.sources.find((source) => source.role === 'content');
    doc.sources.find((source) => source.id === content.id).status = sourceStatus;
    await route.fulfill({ response, json: doc });
  });
  await page.reload();
  await action.scrollIntoViewIfNeeded();
  await expect(page.getByText('Selected materials are still processing.')).toBeVisible();
  const review = page.getByRole('link', { name: 'Check materials', exact: true });
  await expect(review).toBeInViewport();
  await review.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#sources-panel')).toBeFocused();

  sourceStatus = 'error';
  await page.reload();
  await action.scrollIntoViewIfNeeded();
  await expect(page.getByText('Selected materials need attention.')).toBeVisible();
  await expect(review).toBeInViewport();
});

test('long exam title leaves room for Ollama and draft actions', async ({ page }, info) => {
  const title = 'Orientierung auf der Erde, Atlasarbeit und die Großlandschaften Deutschlands';
  const response = await page.request.post('/api/documents', { data: { kind: 'Exam' } });
  expect(response.ok()).toBe(true);
  const doc = await response.json();
  const saved = await page.request.patch('/api/documents/' + doc.id, {
    data: {
      edit: doc.edit,
      settings: {
        ...doc.settings,
        generationModel: 'llama3.1:8b',
        brief: {
          ...doc.settings.brief,
          brief: 'Erstelle eine Prüfung zur Orientierung auf der Erde.',
          subject: 'Geography',
          grade: 'Grade 5',
          language: 'de',
        },
      },
      draft: {
        title,
        instructions: '',
        evidence: [],
        warnings: [],
        teacherNotes: '',
        sections: [
          {
            id: crypto.randomUUID(),
            title: 'Orientierung',
            instructions: '',
            questions: [
              {
                id: crypto.randomUUID(),
                prompt: 'Welche Himmelsrichtung liegt gegenüber von Norden?',
                answer: 'Süden.',
                rubric: 'Richtige Himmelsrichtung.',
                points: 30,
                lines: 2,
                citations: [],
              },
            ],
          },
        ],
      },
    },
  });
  expect(saved.ok()).toBe(true);
  await page.route('**/api/status', (route) => route.fulfill({ json: { provider: 'ollama' } }));
  await page.route('**/api/models', (route) => route.fulfill({ json: ['llama3.1:8b', 'qwen3:8b'] }));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/?document=' + doc.id);
  const heading = page.getByRole('heading', { name: title, exact: true });
  const model = page.getByRole('combobox', { name: 'Ollama model', exact: true });
  const generate = page.getByRole('button', { name: 'Generate exam draft', exact: true });
  await expect(heading).toBeVisible();
  await page.getByText('Change drafting model / review strictness', { exact: true }).click();
  await expect(model).toHaveValue('llama3.1:8b');
  await expect(generate).toBeDisabled();
  await expect(generate).toBeVisible();
  await page.screenshot({ path: info.outputPath('desktop-workspace.png') });

  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await expect(model).toBeVisible();
  await expect(generate).toBeVisible();
  await page.screenshot({ path: info.outputPath('mobile-workspace.png') });
  await page.locator('.exam-export-menu > summary').click();
  await page.getByRole('button', { name: 'More export formats' }).click();
  await expect(page.getByRole('dialog', { name: 'Export document' })).toBeVisible();
  await page.screenshot({ path: info.outputPath('mobile-export.png'), animations: 'disabled' });
});
