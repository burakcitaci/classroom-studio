import { expect, test } from '@playwright/test';

for (const language of ['en', 'de']) {
  test(`wording actions are absent from the ${language} editor`, async ({ page }) => {
    const created = await (await page.request.post('/api/documents', { data: { kind: 'Worksheet' } })).json();
    await page.goto(`/?document=${created.id}&view=editor&lang=${language}`);
    await expect(page.locator('studio-assessment-editor')).toBeVisible();
    await expect(page.locator('studio-simpler-wording')).toHaveCount(0);
    await expect(page.getByRole('button', { name: /simpler wording|einfachere sprache|simplify task wording|aufgabenformulierung vereinfachen/i })).toHaveCount(0);
  });
}
