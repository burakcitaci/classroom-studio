import { expect, test } from '@playwright/test';

test('direct preview saves the latest draft and toast actions resolve a save conflict', async ({ page }) => {
  const created = await (await page.request.post('/api/documents', { data: { kind: 'Exam' } })).json();
  const draft = {
    title: 'Geography practice',
    instructions: '',
    teacherNotes: 'PRIVATE_TEACHER_NOTE',
    warnings: [],
    evidence: [],
    sections: [
      {
        id: crypto.randomUUID(),
        title: 'Maps',
        instructions: '',
        questions: [
          {
            id: crypto.randomUUID(),
            prompt: 'Name a cardinal direction.',
            points: 5,
            lines: 3,
            answer: 'PRIVATE_TEACHER_ANSWER',
            rubric: 'PRIVATE_TEACHER_RUBRIC',
            citations: [],
          },
        ],
      },
    ],
  };
  const saved = await page.request.patch('/api/documents/' + created.id, {
    data: { edit: created.edit, settings: created.settings, draft },
  });
  expect(saved.ok()).toBe(true);
  await page.goto('/?document=' + created.id + '&view=editor&lang=en');
  const navigation = page.getByRole('navigation', { name: 'Document workspace' });
  await expect(navigation).toBeVisible();
  expect((await navigation.getByRole('tab').allTextContents()).map((label) => label.trim())).toEqual(['Plan', 'Editor', 'History', 'Submissions']);
  await expect(page.locator('.document-header .exam-export-menu > summary')).toBeVisible();
  await page.getByLabel('General student instructions (Bearbeitungshinweise)').fill('LATEST_PREVIEW_INSTRUCTIONS');
  const previewButton = page.getByRole('button', { name: 'Preview print layout', exact: true });
  const editorUrl = page.url();
  await previewButton.click();
  const sheet = page.getByRole('dialog', { name: 'Preview the student copy' });
  const preview = sheet.frameLocator('iframe');
  await expect(preview.getByText('LATEST_PREVIEW_INSTRUCTIONS', { exact: false })).toBeVisible();
  await expect(preview.locator('body')).not.toContainText('PRIVATE_TEACHER');
  await expect(page).toHaveURL(editorUrl);
  expect(page.context().pages()).toHaveLength(1);
  await expect
    .poll(() => sheet.locator('.drawer-panel').evaluate((panel) => Math.round(panel.getBoundingClientRect().right)))
    .toBe(page.viewportSize().width);
  await sheet.getByRole('button', { name: 'Close dialog' }).click();
  await expect(previewButton).toBeFocused();
  expect(await (await page.request.get('/api/documents/' + created.id + '/versions')).json()).toEqual([]);

  let conflict = true;
  await page.route('**/api/documents/' + created.id, (route) => {
    if (route.request().method() === 'PATCH' && conflict) {
      conflict = false;
      return route.fulfill({
        status: 409,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'A newer draft exists. Reload it before saving.' }),
      });
    }
    return route.continue();
  });
  await page.getByLabel('Question title').fill('My retained geography draft');
  await page.locator('.question').first().getByRole('button', { name: 'Save & close' }).click();
  const errorToast = page.locator('[data-sonner-toast][data-type="error"]');
  await expect(errorToast).toContainText('A newer draft exists.');
  await expect(errorToast.getByRole('button', { name: 'Load latest draft' })).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await errorToast.getByRole('button', { name: 'Keep my edits' }).click();
  await expect(page.getByText('Saved locally', { exact: true })).toBeVisible();
  await expect(errorToast).toHaveCount(0);
  const latest = await (await page.request.get('/api/documents/' + created.id)).json();
  expect(latest.draft.sections[0].questions[0].title).toBe('My retained geography draft');
});

test('navigation waits for the latest edit while autosave is in flight', async ({ page }) => {
  const doc = await (await page.request.post('/api/documents', { data: { kind: 'Worksheet' } })).json();
  const path = '/api/documents/' + doc.id;
  const draft = {
    title: 'Working worksheet',
    instructions: '',
    teacherNotes: '',
    warnings: [],
    evidence: [],
    sections: [{ id: crypto.randomUUID(), title: 'Questions', instructions: '', questions: [] }],
  };
  expect((await page.request.patch(path, { data: { edit: doc.edit, settings: doc.settings, draft } })).ok()).toBe(true);
  await page.goto('/?document=' + doc.id + '&view=editor&lang=en');

  const firstSave = Promise.withResolvers();
  const releaseFirstSave = Promise.withResolvers();
  const saves = [];
  await page.route('**' + path, async (route) => {
    if (route.request().method() !== 'PATCH') return route.continue();
    saves.push(route.request().postDataJSON().draft.instructions);
    if (saves.length === 1) {
      firstSave.resolve();
      await releaseFirstSave.promise;
    }
    return route.continue();
  });
  try {
    const instructions = page.getByLabel('General student instructions (Bearbeitungshinweise)');
    await instructions.fill('First edit');
    await firstSave.promise;
    await instructions.fill('Latest edit');
    await page.getByRole('button', { name: 'Classes', exact: true }).first().click();
  } finally {
    releaseFirstSave.resolve();
  }

  await expect(page.getByRole('heading', { name: 'Classes', exact: true })).toBeVisible();
  expect(saves).toEqual(['First edit', 'Latest edit']);
  expect((await (await page.request.get(path)).json()).draft.instructions).toBe('Latest edit');
});

test('readiness links to the missing field and undo restore recovers unsnapshotted edits', async ({ page }) => {
  const doc = await (await page.request.post('/api/documents', { data: { kind: 'Worksheet' } })).json();
  const path = '/api/documents/' + doc.id;
  const draft = {
    title: 'Editable worksheet',
    instructions: 'Original instructions',
    teacherNotes: '',
    evidence: [],
    warnings: [],
    sections: [
      {
        id: crypto.randomUUID(),
        title: 'Review',
        instructions: '',
        questions: [
          {
            id: crypto.randomUUID(),
            prompt: 'Name a planet.',
            points: 1,
            lines: 1,
            answer: '',
            rubric: '',
            citations: [],
          },
        ],
      },
    ],
  };
  const saved = await (
    await page.request.patch(path, { data: { edit: doc.edit, settings: doc.settings, draft } })
  ).json();
  await page.request.post(path + '/versions', { data: { edit: saved.edit, kind: 'Teacher' } });
  await page.goto('/?document=' + doc.id + '&view=editor&lang=en');
  await expect(page.getByRole('heading', { name: 'Document editor' })).toBeVisible();
  await page.getByRole('button', { name: 'Approve document' }).click();
  await page.getByRole('button', { name: 'Question 1 needs an answer.' }).click();
  await expect(page.getByLabel('Expected answers', { exact: true })).toBeFocused();
  await page.getByLabel('General student instructions (Bearbeitungshinweise)').fill('Later edits');
  await page.getByRole('tab', { name: 'History', exact: true }).click();
  await page.getByRole('button', { name: 'Restore as working draft' }).click();
  await expect(page.getByLabel('General student instructions (Bearbeitungshinweise)')).toHaveValue('Original instructions');
  await page.getByRole('button', { name: 'Undo restore' }).click();
  await expect(page.getByLabel('General student instructions (Bearbeitungshinweise)')).toHaveValue('Later edits');
});

test('review notes stay visible, draft saving is allowed and readiness points to acknowledgment', async ({ page }) => {
  const created = await (await page.request.post('/api/documents', { data: { kind: 'Exam' } })).json();
  const warnings = ['Check the atlas page references before printing.', 'Review the scale calculation for this class.'];
  const draft = {
    title: 'Atlas exam',
    instructions: '',
    teacherNotes: '',
    evidence: [],
    warnings,
    sections: [
      {
        id: crypto.randomUUID(),
        title: 'Maps',
        instructions: '',
        questions: [
          {
            id: crypto.randomUUID(),
            prompt: 'Name a cardinal direction.',
            points: 5,
            lines: 2,
            answer: 'North.',
            rubric: 'One correct direction.',
            citations: [],
          },
        ],
      },
    ],
  };
  expect(
    (
      await page.request.patch('/api/documents/' + created.id, {
        data: { edit: created.edit, settings: created.settings, draft },
      })
    ).ok(),
  ).toBe(true);
  await page.goto('/?document=' + created.id + '&view=editor&lang=en');
  const notes = page.locator('#draft-review-notes');
  for (const warning of warnings) await expect(notes.getByText(warning, { exact: true })).toBeVisible();
  await expect(notes.getByLabel(/Acknowledge checks/)).not.toBeChecked();
  await expect(page.getByRole('button', { name: 'Approve exam', exact: true })).toBeDisabled();
  await page.getByRole('radio', { name: 'Schülerblatt (Exam)' }).check();
  await expect(page.getByLabel('Task stem for students (Aufgabenstellung)')).toBeVisible();
  await expect(page.getByLabel('Expected answers')).toHaveCount(0);
  await page.getByRole('radio', { name: 'Erwartungshorizont (Key)', exact: true }).check();
  await expect(page.getByLabel('Task stem for students (Aufgabenstellung)')).toHaveCount(0);
  await expect(page.locator('.question-card-key').getByText('Expected answers')).toBeVisible();
  await page.getByRole('radio', { name: 'Combined Prep' }).check();
  await expect(page.getByLabel('Task stem for students (Aufgabenstellung)')).toBeVisible();
  await expect(page.locator('.question-card-key').getByText('Expected answers')).toBeVisible();
  expect(await (await page.request.get('/api/documents/' + created.id + '/versions')).json()).toEqual([]);
  await expect(page.getByRole('button', { name: 'Save version', exact: true })).toBeEnabled();
  await page.getByRole('button', { name: 'Save version', exact: true }).click();
  await expect(page.getByText('Version 1 saved.', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save version', exact: true })).toBeDisabled();
  await notes.getByLabel(/Acknowledge checks/).check();
  await page.getByRole('button', { name: 'Approve exam', exact: true }).click();
  await expect(page.getByText('Version 1 is ready.', { exact: true })).toBeVisible();
  expect((await (await page.request.get('/api/documents/' + created.id)).json()).ready).toBe(true);
});
