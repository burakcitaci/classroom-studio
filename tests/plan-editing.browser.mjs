import { expect, test } from '@playwright/test';

async function createPlan(page) {
  const doc = await (await page.request.post('/api/documents', { data: { kind: 'Exam' } })).json();
  const settings = {
    ...doc.settings,
    brief: { ...doc.settings.brief, brief: 'Original geography plan', duration: 30, totalPoints: 20 },
  };
  expect(
    (await page.request.patch('/api/documents/' + doc.id, { data: { edit: doc.edit, settings, draft: null } })).ok(),
  ).toBe(true);
  return doc.id;
}

for (const locale of ['en', 'de']) {
  test('Plan supports explicit edit, cancel and save in ' + locale, async ({ page }) => {
    const id = await createPlan(page);
    await page.clock.install();
    await page.goto('/?document=' + id + '&view=brief&lang=' + locale);
    const words =
      locale === 'de'
        ? {
            edit: 'Plan bearbeiten',
            save: 'Plan speichern',
            cancel: 'Abbrechen',
            brief: 'Verbindliche Aufgabenfolge (Aufgabenstellung)',
            duration: 'Dauer (Minuten)',
            more: '+ Vorlage',
            back: 'Zurück zu den Dokumenten',
            blocked: 'Speichere deine Planänderungen',
            saved: 'Plan gespeichert.',
          }
        : {
            edit: 'Edit plan',
            save: 'Save plan',
            cancel: 'Cancel',
            brief: 'Mandatory task sequence (Aufgabenstellung)',
            duration: 'Duration (minutes)',
            more: '+ Preset',
            back: 'Back to documents',
            blocked: 'Save or cancel your plan changes',
            saved: 'Plan saved.',
          };
    const brief = page.getByLabel(words.brief);
    await expect(brief).toBeDisabled();
    await page.getByRole('button', { name: words.edit, exact: true }).click();
    await expect(brief).toBeEditable();
    await brief.fill('Keep these edits local until I save.');
    await page.clock.runFor(1500);
    expect((await (await page.request.get('/api/documents/' + id)).json()).settings.brief.brief).toBe(
      'Original geography plan',
    );
    await page.getByRole('button', { name: words.back, exact: true }).click();
    await expect(page.locator('[data-sonner-toast]').filter({ hasText: words.blocked })).toBeVisible();
    await expect(brief).toHaveValue('Keep these edits local until I save.');
    await page.getByRole('button', { name: words.cancel, exact: true }).click();
    await expect(brief).toHaveValue('Original geography plan');
    await expect(brief).toBeDisabled();
    await page.getByRole('button', { name: words.edit, exact: true }).click();
    await brief.fill('Updated and explicitly saved geography plan');
    await page.getByText(words.more, { exact: true }).first().click();
    await page.getByLabel(words.duration).fill('45');
    await page.getByRole('button', { name: words.save, exact: true }).click();
    await expect(page.getByText(words.saved, { exact: true })).toBeVisible();
    await expect(brief).toBeDisabled();
    await page.reload();
    await expect(brief).toHaveValue('Updated and explicitly saved geography plan');
    const persisted = await (await page.request.get('/api/documents/' + id)).json();
    expect(persisted.settings.brief.duration).toBe(45);
  });
}

test('a failed Plan save keeps edits available for retry', async ({ page }) => {
  const id = await createPlan(page);
  await page.goto('/?document=' + id + '&view=brief&lang=en');
  await page.getByRole('button', { name: 'Edit plan', exact: true }).click();
  const brief = page.getByLabel('Mandatory task sequence (Aufgabenstellung)');
  await brief.fill('My plan survives a failed save');
  let fail = true;
  await page.route('**/api/documents/' + id, (route) => {
    if (route.request().method() === 'PATCH' && fail) {
      fail = false;
      return route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Temporary save failure' }),
      });
    }
    return route.continue();
  });
  await page.getByRole('button', { name: 'Save plan', exact: true }).click();
  await expect(page.getByText('Temporary save failure', { exact: true })).toBeVisible();
  await expect(brief).toBeEditable();
  await expect(brief).toHaveValue('My plan survives a failed save');
  await page.getByRole('button', { name: 'Save plan', exact: true }).click();
  await expect(page.getByText('Plan saved.', { exact: true })).toBeVisible();
  expect((await (await page.request.get('/api/documents/' + id)).json()).settings.brief.brief).toBe(
    'My plan survives a failed save',
  );
});

test('Plan save conflicts preserve edits and can be resolved from the toast', async ({ page }) => {
  const id = await createPlan(page);
  await page.goto('/?document=' + id + '&view=brief&lang=en');
  await page.getByRole('button', { name: 'Edit plan', exact: true }).click();
  const brief = page.getByLabel('Mandatory task sequence (Aufgabenstellung)');
  await brief.fill('My explicitly retained plan');
  const remote = await (await page.request.get('/api/documents/' + id)).json();
  expect(
    (
      await page.request.patch('/api/documents/' + id, {
        data: {
          edit: remote.edit,
          settings: { ...remote.settings, brief: { ...remote.settings.brief, brief: 'Changed in another window' } },
          draft: remote.draft,
        },
      })
    ).ok(),
  ).toBe(true);
  await page.getByRole('button', { name: 'Save plan', exact: true }).click();
  const conflict = page.locator('[data-sonner-toast][data-type="error"]');
  await expect(conflict.getByRole('button', { name: 'Keep my edits', exact: true })).toBeVisible();
  await expect(brief).toHaveValue('My explicitly retained plan');
  await conflict.getByRole('button', { name: 'Keep my edits', exact: true }).click();
  await expect(page.getByText('Plan saved.', { exact: true })).toBeVisible();
  await expect(brief).toBeDisabled();
  expect((await (await page.request.get('/api/documents/' + id)).json()).settings.brief.brief).toBe(
    'My explicitly retained plan',
  );
});

test('saving an edited plan updates Editor metadata and the saved task sequence without generating or replacing its draft', async ({ page }) => {
  const id = await createPlan(page);
  const url = '/api/documents/' + id;
  const doc = await (await page.request.get(url)).json();
  const draft = {
    title: 'Geography exam',
    instructions: 'Use the supplied maps.',
    teacherNotes: '',
    evidence: [],
    warnings: [],
    sections: [{
      id: crypto.randomUUID(),
      title: 'Map skills',
      instructions: '',
      questions: [{
        id: crypto.randomUUID(), prompt: 'Explain how to read a map scale.', points: 20,
        lines: 2, answer: 'Use the ratio.', rubric: 'Explain both units.', citations: [],
      }],
    }],
  };
  const working = await page.request.patch(url, { data: { edit: doc.edit, settings: doc.settings, draft } });
  expect(working.ok()).toBe(true);
  const initialVersion = await page.request.post(url + '/versions', {
    data: { edit: (await working.json()).edit, kind: 'Teacher' },
  });
  expect(initialVersion.ok()).toBe(true);
  expect((await initialVersion.json()).versionLabel).toBe('1');
  await page.goto('/?document=' + id + '&view=brief&lang=en');
  const generationRequests = [];
  page.on('request', (request) => {
    if (request.method() === 'POST' && new URL(request.url()).pathname === url + '/jobs') {
      generationRequests.push(request);
    }
  });

  await page.getByRole('button', { name: 'Edit plan', exact: true }).click();
  const save = page.getByRole('button', { name: 'Save plan', exact: true });
  await expect(page.locator('.section-head').filter({ has: save })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Generate exam draft', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: '+ Preset', exact: true }).click();
  const updatedSequence = 'Compare two map scales.\nExplain when to use each scale.';
  await page.getByLabel('Mandatory task sequence (Aufgabenstellung)').fill(updatedSequence);
  await page.getByLabel('Duration (minutes)').fill('45');
  await page.getByLabel('Total points', { exact: true }).fill('25');
  await save.click();

  await expect(page.getByText('Plan saved.', { exact: true })).toBeVisible();
  await page.getByRole('tab', { name: 'Editor', exact: true }).click();
  await expect(page.locator('.document-header .metadata')).toContainText('45 min · 25 points');
  await expect(page.getByLabel('Task stem for students (Aufgabenstellung)')).toHaveValue('Explain how to read a map scale.');
  const sequence = page.locator('details').filter({ has: page.getByText('Saved task sequence', { exact: true }) });
  await expect(sequence.locator('p')).toBeVisible();
  expect(await sequence.locator('p').textContent()).toBe(updatedSequence);
  await expect(page.getByLabel('Point breakdown and scoring guidance')).toHaveValue('Explain both units.');
  await page.getByRole('radio', { name: 'Schülerblatt (Exam)' }).check();
  await expect(sequence).toHaveCount(0);
  const saved = await (await page.request.get(url)).json();
  expect(saved.draft).toEqual(draft);
  await page.getByRole('tab', { name: 'History', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Preview version 1.1', exact: true })).toBeVisible();
  const [version] = await (await page.request.get(url + '/versions')).json();
  expect(version.settings.brief.brief).toBe(updatedSequence);
  expect(version.draft).toEqual(draft);
  expect(generationRequests).toHaveLength(0);
});
