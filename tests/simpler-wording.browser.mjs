import { expect, test } from '@playwright/test';

async function worksheet(page, language = 'en') {
  const created = await (await page.request.post('/api/documents', { data: { kind: 'Worksheet' } })).json();
  const draft = {
    title: 'Weather worksheet',
    instructions: 'Utilize the notes in order to answer.',
    teacherNotes: 'Private note',
    warnings: [],
    evidence: [],
    sections: [
      {
        id: crypto.randomUUID(),
        title: 'Weather',
        instructions: '',
        questions: [
          {
            id: crypto.randomUUID(),
            prompt: 'Provide an explanation of weather.',
            points: 2,
            lines: 3,
            answer: 'Short-term conditions.',
            rubric: 'Two points for short-term conditions.',
            citations: [],
          },
        ],
      },
    ],
  };
  const response = await page.request.patch('/api/documents/' + created.id, {
    data: {
      edit: created.edit,
      settings: { ...created.settings, brief: { ...created.settings.brief, language } },
      draft,
    },
  });
  expect(response.ok()).toBe(true);
  const doc = await response.json();
  await page.goto('/?document=' + doc.id + '&view=editor&lang=' + language);
  return doc;
}

test('simpler wording can be previewed, reopened and saved separately without changing the original', async ({
  page,
}) => {
  const original = await worksheet(page);
  const trigger = page.getByRole('button', { name: 'Simpler wording', exact: true });
  await trigger.click();
  const sheet = page.getByRole('dialog', { name: 'Simpler wording', exact: true });
  await sheet.getByRole('button', { name: 'Generate simpler wording' }).click();
  await expect(sheet.getByText('Explain weather.', { exact: true })).toBeVisible();
  await expect(sheet.getByText('Provide an explanation of weather.', { exact: true })).toBeVisible();
  await sheet.getByText('Answer and scoring (unchanged)', { exact: true }).click();
  await expect(sheet.getByText('Short-term conditions.', { exact: true })).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await sheet.getByRole('button', { name: 'Close dialog' }).click();
  await expect(trigger).toBeFocused();
  expect(await (await page.request.get('/api/documents/' + original.id)).json()).toEqual(original);
  await page.reload();
  await trigger.click();
  await expect(sheet.getByText('Explain weather.', { exact: true })).toBeVisible();
  await expect(sheet.getByText('Wording changes: 2')).toBeVisible();
  await page.route(
    '**/api/documents/' + original.id + '/adaptations/*',
    (route) => route.fulfill({ status: 503, json: { message: 'Save temporarily unavailable.' } }),
    { times: 1 },
  );
  await sheet.getByRole('button', { name: 'Save as separate document' }).click();
  await expect(sheet.getByRole('alert')).toHaveText('Save temporarily unavailable.');
  await sheet.getByRole('button', { name: 'Save as separate document' }).click();
  await expect(page).not.toHaveURL(new RegExp('document=' + original.id));
  await expect(page.getByLabel('Document title')).toHaveValue('Weather worksheet – simpler wording');
  const copyId = new URL(page.url()).searchParams.get('document');
  const copy = await (await page.request.get('/api/documents/' + copyId)).json();
  expect(copy.draft.sections[0].questions[0]).toEqual({
    ...original.draft.sections[0].questions[0],
    prompt: 'Explain weather.',
  });
  expect(copy.ready).toBe(false);
  expect(await (await page.request.get('/api/documents/' + original.id)).json()).toEqual(original);
});

test('an unchanged preview cannot be saved from the drawer or the API', async ({ page }) => {
  const doc = await worksheet(page);
  doc.draft.instructions = 'Use the notes.';
  doc.draft.sections[0].questions[0].prompt = 'Explain weather.';
  const update = await page.request.patch('/api/documents/' + doc.id, {
    data: { edit: doc.edit, draft: doc.draft, settings: doc.settings },
  });
  expect(update.ok()).toBe(true);
  const current = await update.json();
  await page.reload();
  await page.getByRole('button', { name: 'Simpler wording', exact: true }).click();
  const sheet = page.getByRole('dialog', { name: 'Simpler wording' });
  await sheet.getByRole('button', { name: 'Generate simpler wording' }).click();
  await expect(sheet.getByText('This preview has no wording changes to save.')).toBeVisible();
  await expect(sheet.getByRole('button', { name: 'Save as separate document' })).toBeDisabled();
  const jobs = await (await page.request.get('/api/documents/' + doc.id + '/jobs')).json();
  const save = await page.request.post('/api/documents/' + doc.id + '/adaptations/' + jobs[0].id, {
    data: { edit: current.edit },
  });
  expect(save.status()).toBe(400);
});

test('a stale preview cannot be saved and a failed preview load can be retried', async ({ page }) => {
  const original = await worksheet(page);
  await page.getByRole('button', { name: 'Simpler wording', exact: true }).click();
  const sheet = page.getByRole('dialog', { name: 'Simpler wording', exact: true });
  let fail = true;
  await page.route('**/api/documents/' + original.id + '/jobs/*', (route) => {
    if (fail) {
      fail = false;
      return route.fulfill({ status: 503, body: '{}' });
    }
    return route.continue();
  });
  await sheet.getByRole('button', { name: 'Generate simpler wording' }).click();
  await expect(sheet.getByText('Could not load the preview. Try again.')).toBeVisible();
  await sheet.getByRole('button', { name: 'Reload preview' }).click();
  await expect(sheet.getByRole('button', { name: 'Save as separate document' })).toBeEnabled();
  const response = await page.request.patch('/api/documents/' + original.id, {
    data: {
      edit: original.edit,
      settings: original.settings,
      draft: { ...original.draft, title: 'Changed elsewhere' },
    },
  });
  expect(response.ok()).toBe(true);
  await expect(sheet.getByText('The original has changed. Generate a new preview before saving.')).toBeVisible();
  await expect(sheet.getByRole('button', { name: 'Save as separate document' })).toBeDisabled();
  await sheet.getByRole('button', { name: 'Generate simpler wording' }).click();
  await expect(sheet.getByRole('heading', { name: 'Changed elsewhere' })).toBeVisible();
  await expect(sheet.getByRole('button', { name: 'Save as separate document' })).toBeEnabled();
});

test('German simpler wording labels and saved document title are localized', async ({ page }) => {
  await worksheet(page, 'de');
  await expect(page.getByRole('heading', { name: 'Dokumenteditor' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Dokument freigeben' })).toBeVisible();
  await page.getByRole('tab', { name: 'Plan', exact: true }).click();
  await expect(page.locator('#plan-heading')).toHaveText('Dokumentstruktur und Ziele');
  await page.getByRole('tab', { name: 'Bearbeiten', exact: true }).click();
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.getByRole('button', { name: 'Einfacher formulieren', exact: true }).click();
  const sheet = page.getByRole('dialog', { name: 'Einfacher formulieren', exact: true });
  await sheet.getByRole('button', { name: 'Einfachere Formulierungen erstellen' }).click();
  await expect(sheet.getByRole('button', { name: 'Als separates Dokument speichern' })).toBeEnabled();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await sheet.getByRole('button', { name: 'Als separates Dokument speichern' }).click();
  await expect(page.locator('.document-header h1')).toHaveText('Weather worksheet – einfacher formuliert');
});
