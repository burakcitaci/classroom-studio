import { seedExam } from './exam-fixture.mjs';
import { test, expect } from '@playwright/test';
for (const lang of ['en', 'de'])
  test('teacher verifies a typed exam in ' + lang, async ({ page }) => {
    const de = lang === 'de';
    if (de) await page.setViewportSize({ width: 390, height: 844 });
    const { doc, path, edit } = await seedExam(page);
    const res = await page.request.post(path + '/versions', { data: { edit, kind: 'Ready' } });
    expect(res.ok()).toBeTruthy();
    await page.goto('/?document=' + doc.id + '&view=editor&lang=' + lang);
    const btn = (en, german) => page.getByRole('button', { name: de ? german : en, exact: true });
    const tab = page.getByRole('tab', { name: de ? /^Abgaben/ : /^Submissions/ });
    const open = () => tab.click();
    await open();
    const sheet = page.locator('#panel-submissions');
    await expect(sheet).toBeVisible();
    await expect(page).toHaveURL(/view=submissions/);
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await page
      .getByLabel(/Upload typed|PDF, DOCX oder TXT/)
      .setInputFiles({ name: 'paper.txt', mimeType: 'text/plain', buffer: Buffer.from('Question 1\n42') });
    await sheet
      .locator('details')
      .filter({ has: page.locator('textarea') })
      .locator('summary')
      .click();
    await page.getByLabel(de ? 'Optionaler Notenschlüssel' : 'Optional grade scale').fill('90 A\n80 B\n0 C');
    await page.getByLabel(de ? 'Abgabecode' : 'Paper code').fill('P-017');
    await expect(sheet.locator('article textarea')).toHaveCount(0);
    await expect(sheet.locator('article blockquote')).toHaveText('42');
    // Keep the model busy through a status refresh, even in fast demo mode.
    await page.route('**/grading/submissions', async (route) => {
      const response = await route.fetch();
      const paper = await response.json();
      await route.fulfill({ response, json: { ...paper, state: 'grading', progress: 0 } });
    });
    let reads = 0;
    await page.route('**/grading/submissions/*', async (route) => {
      const response = await route.fetch();
      if (++reads === 1) {
        const paper = await response.json();
        await route.fulfill({ response, json: { ...paper, state: 'grading', progress: 1 } });
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        await route.fulfill({ response });
      }
    });
    await expect(
      sheet.getByRole('button', { name: /Grade with AI|Grade manually|Mit KI bewerten|Manuell bewerten/ }),
    ).toHaveCount(0);
    await btn('Submit paper', 'Abgabe einreichen').click();
    const status = sheet.getByRole('progressbar').locator('..');
    await expect(sheet.getByRole('progressbar')).toBeVisible();
    await expect(status).toContainText('/ 1');
    const back = btn('← All submissions', '← Alle Abgaben');
    await expect(back).toBeEnabled();
    await back.focus();
    await expect(back).toBeFocused();
    await expect(sheet).toContainText('10/10 · 100% · A', { timeout: 10000 });
    await expect(sheet.getByText(/ID: P-017/)).toBeVisible();
    await expect(sheet.getByText(de ? /Aktualisiert am/ : /Updated on/)).toBeVisible();
    if (de) await expect(sheet.locator('time')).toHaveText(/\d{2}\.\d{2}\.\d{4}/);
    await expect(sheet.getByText(de ? /Extrahierter Aufgabentext \/ OCR/ : /Extracted task text \/ OCR/)).toBeVisible();
    const versionPicker = page.getByRole('combobox', { name: de ? 'Freigegebene Version' : 'Approved version' });
    await expect(versionPicker).toBeVisible();
    if (!de) {
      const backBox = await btn('← All submissions', '← Alle Abgaben').boundingBox();
      const pickerBox = await versionPicker.boundingBox();
      expect(pickerBox.y).toBeLessThan(backBox.y + backBox.height);
      expect(pickerBox.x).toBeGreaterThan(backBox.x + backBox.width);
      expect(pickerBox.width).toBeLessThan(page.viewportSize().width / 2);
    }
    await btn('Accept remaining suggestions', 'Übrige Vorschläge übernehmen').click();
    const scores = sheet.getByRole('group', { name: /Teacher score override|Punkte manuell vergeben/ });
    await expect(scores.getByRole('button', { name: '10', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await scores.getByRole('button', { name: '8', exact: true }).click();
    await expect(sheet).toContainText('8/10 · 80% · B');
    await btn('Save draft', 'Entwurf speichern').click();
    await expect(sheet.getByRole('status').filter({ hasText: de ? 'Gespeichert' : 'Saved' })).toBeVisible();
    await page.unroute('**/grading/submissions');
    await page.unroute('**/grading/submissions/*');
    await page.reload();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await expect(tab).toContainText('(1)');
    const submission = sheet.getByRole('row').filter({ hasText: 'P-017' });
    await expect(sheet.getByRole('heading', { name: /Finalized grades|Abschließend bewertet/ })).toHaveCount(0);
    await expect(sheet.getByRole('button', { name: /Paper actions|Abgabeaktionen/ })).toHaveCount(0);
    await expect(submission).toContainText('10/10 · 100% · A');
    await expect(submission).toContainText('8/10 · 80% · B');
    const search = sheet.getByRole('searchbox');
    await search.fill('absent');
    await expect(submission).toHaveCount(0);
    await search.fill('p-017');
    await expect(submission).toBeVisible();
    const statusFilter = sheet.getByRole('combobox', { name: 'Status', exact: true });
    await statusFilter.selectOption('finalized');
    await expect(submission).toHaveCount(0);
    await statusFilter.selectOption('review');
    await expect(submission).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
    await submission.getByRole('button', { name: 'P-017', exact: true }).click();
    await scores.getByRole('button', { name: '7', exact: true }).click();
    await btn('Finalize grade · P-017', 'Note festlegen · P-017').click();
    const confirmation = page.getByRole('dialog', { name: de ? 'Note festlegen' : 'Finalize grade' });
    await expect(confirmation).toContainText('P-017');
    await confirmation.getByRole('button', { name: de ? 'Note festlegen' : 'Finalize grade' }).click();
    await expect(sheet).toContainText('7/10 · 70% · C');
    await expect(scores.getByRole('button', { name: '7', exact: true })).toBeDisabled();
    await expect(sheet.getByText(de ? /Endnote · 7\/10/ : /Final grade · 7\/10/)).toBeVisible();
    await page.reload();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await expect(sheet.getByRole('row').filter({ hasText: 'P-017' })).toContainText('7/10 · 70% · C');
    await expect(tab).not.toContainText('(1)');
    await expect(page.getByLabel(/Optional grade scale|Optionaler Notenschlüssel/)).toHaveCount(0);
    if (de) return;
    await page
      .getByLabel(/Upload typed/)
      .setInputFiles({ name: 'unmatched.txt', mimeType: 'text/plain', buffer: Buffer.from('No numbered headings') });
    await page.getByLabel('Paper code').fill('P-018');
    await expect(sheet.locator('article blockquote')).toContainText('No clear match');
    await btn('Submit paper', 'Abgabe einreichen').click();
    await expect(scores).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: 'Finalize grade' })).toBeDisabled();
    await scores.getByRole('button', { name: '0', exact: true }).click();
    await page.getByRole('button', { name: 'Save draft' }).click();
    await expect(sheet).toContainText('0/10 · 0% · C');
    await expect(page.getByRole('button', { name: 'Correct answers' })).toHaveCount(0);
  });

test('finalized papers retain the AI subtotal when one answer has no suggestion', async ({ page }) => {
  const { doc, path, edit } = await seedExam(page, true);
  const version = await page.request.post(path + '/versions', { data: { edit, kind: 'Ready' } });
  expect(version.ok()).toBeTruthy();
  await page.goto('/?document=' + doc.id + '&view=submissions&lang=en');
  const panel = page.locator('#panel-submissions');
  await panel
    .locator('input[type=file]')
    .setInputFiles({
      name: 'partial.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('Question 1\n42\nQuestion 2\nUncertain'),
    });
  await page.getByLabel('Paper code').fill('P-020');
  await page.getByRole('button', { name: 'Submit paper' }).click();
  await expect(panel).toContainText('Partial · 10/10', { timeout: 10000 });
  await expect(panel.getByRole('button', { name: /1 tasks missing AI marks/ })).toBeVisible();
  await panel.getByRole('button', { name: /Accept remaining/ }).click();
  const finalize = panel.getByRole('button', { name: 'Finalize grade' });
  await expect(finalize).toBeDisabled();
  await panel.getByRole('button', { name: /Task 2 · tasks missing AI marks/ }).click();
  await panel.getByRole('group', { name: /Teacher score override/ }).getByRole('button', { name: '2' }).click();
  await finalize.click();
  await page.getByRole('dialog', { name: 'Finalize grade' }).getByRole('button', { name: 'Finalize grade' }).click();
  await expect(panel.getByRole('group', { name: /Teacher score override/ }).getByRole('button', { name: '2' })).toBeDisabled();
  await expect(panel.getByText(/^Final grade · 12\/15/)).toBeVisible();
  await page.reload();
  const paper = panel.getByRole('row').filter({ hasText: 'P-020' });
  await expect(paper).toContainText('Partial · 10/10');
  await expect(paper).toContainText('12/15 · 80%');
  await paper.getByRole('button', { name: 'P-020', exact: true }).click();
  await expect(panel.getByRole('button', { name: /1 tasks missing AI marks/ })).toBeVisible();
});

test('submissions guide approval and keep uploads scoped to the version the class took', async ({ page }) => {
  const lang = 'en';
  const { doc, path, draft, edit } = await seedExam(page);

  await page.goto('/?document=' + doc.id + '&view=submissions&lang=' + lang);
  const panel = page.locator('#panel-submissions');
  await expect(panel.getByRole('button', { name: 'Upload paper' })).toHaveCount(0);
  await panel.getByRole('button', { name: 'Review and approve exam' }).click();
  await expect(page.getByRole('tab', { name: 'Editor', exact: true })).toHaveAttribute('aria-selected', 'true');
  const res = await page.request.post(path + '/versions', { data: { edit, kind: 'Ready' } });
  expect(res.ok()).toBeTruthy();

  const earlier = await res.json();
  const current = await (await page.request.get(path)).json();
  const changed = structuredClone(draft);
  changed.title = 'Second assessment';
  const next = await (
    await page.request.patch(path, { data: { edit: current.edit, settings: doc.settings, draft: changed } })
  ).json();
  const latest = await (
    await page.request.post(path + '/versions', { data: { edit: next.edit, kind: 'Ready' } })
  ).json();
  await page.goto('/?document=' + doc.id + '&view=submissions&lang=en');
  const versions = panel.getByRole('combobox', { name: /Approved version/ });
  await expect(versions).toHaveValue(latest.id);
  await expect(panel.getByRole('button', { name: 'Upload paper' })).toBeVisible();
  await versions.selectOption(earlier.id);
  await expect(panel).toContainText(draft.title);
  await expect(panel.getByRole('status').filter({ hasText: 'earlier version' })).toBeVisible();
  await page.getByRole('tab', { name: 'History' }).click();
  await page.getByRole('button', { name: 'Grade submissions' }).last().click();
  await expect(versions).toHaveValue(earlier.id);
  await panel
    .locator('input[type=file]')
    .setInputFiles({ name: 'paper.txt', mimeType: 'text/plain', buffer: Buffer.from('Q1\n42') });
  await expect(panel.locator('article blockquote')).toHaveText('42');
  await expect(versions).toBeDisabled();
  await page.getByRole('button', { name: 'Discard changes' }).click();
  await expect(versions).toBeEnabled();
  await versions.selectOption(latest.id);
  await expect(panel).toContainText('Second assessment');
  await expect(panel.locator('article blockquote')).toHaveCount(0);
});

test('submissions pagination stays within the page when the table scrolls', async ({ page }) => {
  await page.setViewportSize({ width: 600, height: 900 });
  const { doc, path, edit } = await seedExam(page);
  const response = await page.request.post(path + '/versions', { data: { edit, kind: 'Ready' } });
  expect(response.ok()).toBeTruthy();

  await page.goto('/?document=' + doc.id + '&view=submissions&lang=en');
  const panel = page.locator('#panel-submissions');
  const uploadButton = panel.locator('studio-page-header').getByRole('button', { name: 'Upload paper' });
  await expect(uploadButton).toBeVisible();
  const [fileChooser] = await Promise.all([page.waitForEvent('filechooser'), uploadButton.click()]);
  await fileChooser.setFiles({ name: 'paper.txt', mimeType: 'text/plain', buffer: Buffer.from('Question 1\n42') });
  await expect(panel.locator('article blockquote')).toHaveText('42');
  await page.getByLabel('Paper code').fill('P-019');
  await page.getByRole('button', { name: 'Submit paper' }).click();
  await expect(panel.getByRole('button', { name: 'All submissions' })).toBeVisible();
  await page.reload();
  await expect(panel.locator('.studio-table-footer')).toBeVisible();

  const narrowWidths = await page.evaluate(() => {
    const tableViewport = document.querySelector('.studio-table-viewport');
    const footer = document.querySelector('.studio-table-footer').getBoundingClientRect();
    const pagination = document.querySelector('.data-table-pagination').getBoundingClientRect();
    return {
      document: document.documentElement.scrollWidth,
      page: window.innerWidth,
      table: tableViewport.scrollWidth,
      tableViewport: tableViewport.clientWidth,
      paginationRightGap: footer.right - pagination.right,
    };
  });
  expect(narrowWidths.document).toBeLessThanOrEqual(narrowWidths.page);
  expect(narrowWidths.table).toBeGreaterThan(narrowWidths.tableViewport);
  expect(narrowWidths.paginationRightGap).toBeLessThanOrEqual(1);
  await expect(panel.locator('.studio-table-footer')).toContainText('1 on this page');

  await page.setViewportSize({ width: 1280, height: 900 });
  const desktopWidths = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    page: window.innerWidth,
  }));
  expect(desktopWidths.document).toBeLessThanOrEqual(desktopWidths.page);
});

test('upload a named paper, add the student, then match the next exam to the same class roster', async ({ page }) => {
  const room = await (
    await page.request.post('/api/classes', { data: { title: 'Weather 10', subject: 'Science', grade: '10' } })
  ).json();
  const { doc, path, edit } = await seedExam(page, false, room.id);
  const approved = await page.request.post(path + '/versions', { data: { edit, kind: 'Ready' } });
  expect(approved.ok()).toBeTruthy();
  await page.goto('/?document=' + doc.id + '&view=submissions&lang=en');
  const panel = page.locator('#panel-submissions');
  const dialog = page.getByRole('dialog');
  for (const [index, name] of ['Lea Meier', 'Lea Meyer'].entries()) {
    const code = 'WEATHER-' + index;
    await panel
      .locator('input[type=file]')
      .setInputFiles({
        name: 'paper.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('Name: ' + name + '   Datum: 17.03.2026\nQuestion 1\n42'),
      });
    await expect(panel.getByLabel('Student name')).toHaveValue(name);
    await expect(panel.getByLabel('Exam date')).toHaveValue('2026-03-17');
    await expect(panel.locator('article blockquote')).toHaveText('42');
    await page.getByLabel('Paper code').fill(code);
    await panel.getByRole('button', { name: 'Submit paper' }).click();
    await expect(panel).toContainText('10/10', { timeout: 10000 });
    await panel.getByRole('button', { name: 'All submissions' }).click();
    const row = panel.getByRole('row').filter({ hasText: code });
    await expect(row).toContainText(name);
    await row.getByRole('button', { name: 'Add to class' }).click();
    await expect(dialog).toContainText('Weather 10');
    if (!index) {
      await dialog.getByLabel('Student name').fill('Lea Meyer');
      await dialog.getByLabel('Exam date').fill('2026-03-18');
    }
    await dialog.getByRole('button', { name: index ? 'Link student' : 'Add to class' }).click();
    await expect(dialog).toHaveCount(0);
    await expect(row).toContainText('Lea Meyer');
    await expect(row.getByRole('button', { name: 'Student and exam date' })).toBeVisible();
  }
  await page.reload();
  await expect(panel.getByRole('row').filter({ hasText: 'Lea Meyer' })).toHaveCount(2);
  await page.goto('/?class=' + room.id + '&lang=en');
  await page.getByRole('button', { name: 'Students', exact: true }).click();
  const roster = page.locator('studio-class-students');
  const student = roster.getByRole('row').filter({ hasText: 'Lea Meyer' });
  await expect(student).toHaveCount(1);
  await expect(student.getByRole('cell', { name: '2', exact: true })).toBeVisible();
  await roster.getByRole('button', { name: 'Add student' }).click();
  await dialog.getByLabel('Student name').fill('Alex Stern');
  await dialog.getByRole('button', { name: 'Add student' }).click();
  await expect(roster.getByText('Alex Stern')).toBeVisible();
  await roster.getByRole('searchbox').fill('lea');
  await expect(student).toBeVisible();
  await expect(roster.getByText('Alex Stern')).toHaveCount(0);
  // An ambiguous name must never be linked by default.
  const rosterPath = '/api/classes/' + room.id + '/students';
  const duplicate = await page.request.post(rosterPath, { data: { name: 'Lea Meyer' } });
  expect(duplicate.ok()).toBeTruthy();
  const version = await approved.json();
  const api = '/api/documents/' + doc.id + '/versions/' + version.id + '/grading/submissions';
  const response = await page.request.post(api, {
    headers: { 'idempotency-key': crypto.randomUUID() },
    multipart: {
      paperCode: 'WEATHER-3',
      scale: 'null',
      file: {
        name: 'third.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('Student name: Lea Meyer\nDate: 2026-03-19\nQ1\n42'),
      },
    },
  });
  expect(response.ok()).toBeTruthy();
  await page.goto('/?document=' + doc.id + '&view=submissions&lang=en');
  const third = panel.getByRole('row').filter({ hasText: 'WEATHER-3' });
  await third.getByRole('button', { name: 'Add to class' }).click();
  const picker = dialog.getByRole('combobox', { name: 'Class roster' });
  await expect(picker).toHaveValue('choose');
  await expect(dialog.getByRole('button', { name: 'Link student' })).toBeDisabled();
  const rosterRows = await (await page.request.get(rosterPath)).json();
  const correct = rosterRows.find((person) => person.paperCount === 2);
  await picker.selectOption(correct.id);
  await dialog.getByRole('button', { name: 'Link student' }).click();
  await expect(dialog).toHaveCount(0);
  const updated = await (await page.request.get(rosterPath)).json();
  expect(updated.find((person) => person.id === correct.id).paperCount).toBe(3);
});

test('bulk paper removal confirms its scope, handles a conflict and retries only the remaining paper', async ({ page }) => {
  const { doc, path, edit } = await seedExam(page);
  const response = await page.request.post(path + '/versions', { data: { edit, kind: 'Ready' } });
  expect(response.ok()).toBe(true);
  const version = await response.json();
  const api = '/api/documents/' + doc.id + '/versions/' + version.id + '/grading/submissions';
  for (const paperCode of ['BATCH-A', 'BATCH-B']) {
    const response = await page.request.post(api, {
      headers: { 'idempotency-key': crypto.randomUUID() },
      multipart: {
        paperCode,
        scale: 'null',
        file: {
          name: 'third.txt',
          mimeType: 'text/plain',
          buffer: Buffer.from('Q1\n42'),
        },
      },
    });
    expect(response.ok()).toBe(true);
  }
  await page.goto('/?document=' + doc.id + '&view=submissions&lang=en');
  const panel = page.locator('#panel-submissions');
  const actions = page.getByRole('group', { name: 'Selected paper actions' });
  const button = actions.getByRole('button', { name: 'Delete selected papers' });
  const dialog = page.getByRole('dialog', { name: 'Delete selected papers' });
  await expect(panel.getByRole('row').filter({ hasText: /BATCH-[AB]/ })).toHaveCount(2);
  await expect(panel.getByRole('row').filter({ hasText: /BATCH-[AB]/ }).getByText(/Grading/)).toHaveCount(0, { timeout: 12000 });
  await panel.getByRole('columnheader').getByRole('checkbox').check();
  await button.click();
  await expect(dialog.getByRole('listitem')).toHaveCount(2);
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await expect(dialog).toHaveCount(0);
  const list = async () => (await page.request.get(api)).json();
  const original = await list();
  expect(original).toHaveLength(2);
  const failed = original.find(row => row.paperCode === 'BATCH-B');
  await page.route('**/submissions/' + failed.id + '?*', route =>
    route.fulfill({ status: 409, json: { message: 'Paper changed' } }), { times: 1 });
  await button.click();
  const confirm = dialog.getByRole('button', { name: 'Delete selected papers' });
  await confirm.click();
  await expect(dialog.getByRole('alert')).toBeVisible();
  const remainingPaper = dialog.getByRole('listitem');
  await expect(remainingPaper).toContainText('BATCH-B');
  await expect(remainingPaper).toContainText('Paper changed');
  await expect.poll(async () => (await list()).map(row => row.id)).toEqual([failed.id]);
  await expect(confirm).toBeEnabled();
  await confirm.click();
  await expect(dialog).toHaveCount(0);
  await expect(actions).toHaveCount(0);
  await expect.poll(list).toEqual([]);
});
