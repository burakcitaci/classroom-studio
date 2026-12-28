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
    await page.goto('/?document=' + doc.id + '&view=history&lang=' + lang);
    const btn = (en, german) => page.getByRole('button', { name: de ? german : en, exact: true });
    const open = () => btn('Grade submissions', 'Abgaben bewerten').click();
    await open();
    const sheet = page.locator('hlm-sheet, .drawer-panel').last();
    await page.getByLabel(de ? 'Optionaler Notenschlüssel' : 'Optional grade scale').fill('90 A\n80 B\n0 C');
    await page
      .getByLabel(/Upload typed|PDF, DOCX oder TXT/)
      .setInputFiles({ name: 'paper.txt', mimeType: 'text/plain', buffer: Buffer.from('Question 1\n42') });
    await page.getByLabel(de ? 'Abgabecode' : 'Paper code').fill('P-017');
    await expect(sheet.locator('article textarea')).toHaveCount(0);
    await expect(sheet.locator('article blockquote')).toHaveText('42');
    await btn('Grade with AI', 'Mit KI bewerten').click();
    await expect(sheet).toContainText('10/10 · 100% · A');
    await btn('Accept · 10 / 10', 'Übernehmen · 10 / 10').click();
    await page.getByLabel(/Awarded points|Vergebene Punkte/).fill('8');
    await btn('Save review', 'Bewertung speichern').click();
    await expect(sheet).toContainText('8/10 · 80% · B');
    await page.reload();
    await open();
    await page.getByRole('button', { name: /P-017/ }).click();
    await page.getByLabel(/Awarded points|Vergebene Punkte/).fill('7');
    page.once('dialog', (dialog) => dialog.accept());
    await btn('Finalize grade', 'Note festlegen').click();
    await expect(page.getByLabel(/Awarded points|Vergebene Punkte/)).toBeDisabled();
    await page.reload();
    await open();
    await expect(page.getByRole('button', { name: /P-017/ })).toContainText('7/10 · 70% · C');
    await expect(page.getByLabel(/Optional grade scale|Optionaler Notenschlüssel/)).toHaveCount(0);
    if (de) return;
    await page
      .getByLabel(/Upload typed/)
      .setInputFiles({ name: 'unmatched.txt', mimeType: 'text/plain', buffer: Buffer.from('No numbered headings') });
    await page.getByLabel('Paper code').fill('P-018');
    await expect(sheet.locator('article blockquote')).toContainText('No clear match');
    await page.getByRole('button', { name: 'Grade manually' }).click();
    await expect(page.getByRole('button', { name: 'Finalize grade' })).toBeDisabled();
    await page.getByLabel(/Awarded points/).fill('0');
    await page.getByRole('button', { name: 'Save review' }).click();
    await expect(sheet).toContainText('0/10 · 0% · C');
    await expect(page.getByRole('button', { name: 'Correct answers' })).toHaveCount(0);
  });
