import { test, expect } from '@playwright/test';
for (const lang of ['en', 'de'])
  test('teacher verifies a typed exam in ' + lang, async ({ page }) => {
    const de = lang === 'de';
    if (de) await page.setViewportSize({ width: 390, height: 844 });
    const doc = await (await page.request.post('/api/documents', { data: { kind: 'Exam' } })).json();
    const path = '/api/documents/' + doc.id;
    const draft = {
      title: 'Arithmetic',
      instructions: '',
      warnings: [],
      teacherNotes: '',
      evidence: [],
      sections: [
        {
          id: crypto.randomUUID(),
          title: 'Math',
          instructions: '',
          questions: [
            {
              id: crypto.randomUUID(),
              prompt: '6 × 7?',
              points: 10,
              lines: 1,
              answer: '42',
              rubric: 'Correct result',
              citations: [],
            },
          ],
        },
      ],
    };
    const { edit } = await (
      await page.request.patch(path, { data: { edit: doc.edit, settings: doc.settings, draft } })
    ).json();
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
    await sheet.locator('details').filter({ has: page.locator('textarea') }).locator('summary').click();
    await page.getByLabel(de ? 'Optionaler Notenschlüssel'  : 'Optional grade scale').fill('90 A\n80 B\n0 C');
    await page
      .getByLabel(/Upload typed|PDF, DOCX oder TXT/)
      .setInputFiles({ name: 'paper.txt', mimeType: 'text/plain', buffer: Buffer.from('Question 1\n42') });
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
        await route.fulfill({ response });
      }
    });
    await expect(sheet.getByRole('button', { name: /Grade with AI|Grade manually|Mit KI bewerten|Manuell bewerten/ })).toHaveCount(0);
    await btn('Submit paper', 'Abgabe einreichen').click(); 
    const status = sheet.getByRole('status').filter({ hasText: /Grading|Bewertung läuft/ });
    await expect(status).toContainText('· 0');
    const back = btn('All submissions', 'Alle Abgaben');
    await expect(back).toBeEnabled();
    await back.focus();
    await expect(status).toContainText('· 1');
    await expect(back).toBeFocused();
    await expect(sheet).toContainText('10/10 · 100% · A', { timeout: 10000 });
    await btn('Accept grade · 10/10 · 100% · A', 'Note übernehmen · 10/10 · 100% · A').click();
    await expect(page.getByLabel(/Awarded points|Vergebene Punkte/)).toHaveValue('10');
    await btn('Accept · 10 / 10', 'Übernehmen · 10 / 10').click();
    await page.getByLabel(/Awarded points|Vergebene Punkte/).fill('8');
    await btn('Save review', 'Bewertung speichern').click();
    await expect(sheet).toContainText('8/10 · 80% · B');
    await page.unroute('**/grading/submissions');
    await page.unroute('**/grading/submissions/*');
    await page.reload();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await expect(tab).toContainText('(1)');
    const submission = sheet.getByRole('row').filter({ hasText: 'P-017' });
    await expect(submission).toContainText('10/10 · 100% · A');
    await expect(submission).toContainText('8/10 · 80% · B');
    const search = sheet.getByRole('searchbox');
    await search.fill('absent');
    await expect(submission).toHaveCount(0);
    await search.fill('p-017');
    await expect(submission).toBeVisible();
    await submission.getByRole('button', { name: /P-017/ }).click();
    await page.getByLabel(/Awarded points|Vergebene Punkte/).fill('7');
    page.once('dialog', (dialog) => dialog.accept());
    await btn('Finalize grade', 'Note festlegen').click();
    await expect(page.getByLabel(/Awarded points|Vergebene Punkte/)).toBeDisabled();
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
    await expect(page.getByLabel(/Awarded points/)).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: 'Finalize grade' })).toBeDisabled();
    await page.getByLabel(/Awarded points/).fill('0');
    await page.getByRole('button', { name: 'Save review' }).click();
    await expect(sheet).toContainText('0/10 · 0% · C');
    await expect(page.getByRole('button', { name: 'Correct answers' })).toHaveCount(0);
  });
