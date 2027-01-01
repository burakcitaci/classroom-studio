import { expect, test } from '@playwright/test';

for (const width of [456, 320]) {
  test('German guidance toast actions share a height at width ' + width, async ({ page }) => {
    let release;
    const pending = new Promise((resolve) => { release = resolve; });
    await page.setViewportSize({ width, height: 900 });
    await page.route('**/api/library', (route) => route.fulfill({ json: [{
      id: '00000000-0000-4000-8000-000000000458', name: 'regeln.txt', type: 'file',
      status: 'ready', archived: false, material_id: null,
    }] }));
    await page.route('**/api/document-types/guidance/suggest', async (route) => {
      await pending;
      try { await route.fulfill({ json: { guidance: 'Prüfungsregeln.' } }); } catch { /* Request may be canceled. */ }
    });
    await page.goto('/?view=types&lang=de');
    await page.getByRole('button', { name: 'Typ erstellen' }).click();
    await page.getByLabel('Name des Typs').fill('Abitur');
    await page.getByRole('button', { name: 'Aus der Wissensdatenbank vorschlagen' }).click();
    await page.getByRole('dialog', { name: 'Aus der Wissensdatenbank vorschlagen' })
      .getByRole('combobox', { name: 'Quelle auswählen' }).selectOption('00000000-0000-4000-8000-000000000458');
    await page.getByRole('button', { name: 'Erstellen', exact: true }).click();
    const toast = page.locator('[data-sonner-toast]').filter({ hasText: 'Vorgaben aus der ausgewählten Quelle werden erstellt…' });
    await expect(toast).toBeVisible();
    await expect(toast.getByRole('button', { name: 'Protokoll ansehen' })).toBeVisible();
    const buttons = await toast.evaluate((element) => {
      const bounds = [...element.querySelectorAll('.toast-action, .toast-cancel')].map((button) => {
        const { x, y, width, height } = button.getBoundingClientRect();
        return { x, y, width, height };
      });
      return { bounds, fits: element.scrollWidth <= element.clientWidth };
    });
    release();
    expect(buttons.bounds).toHaveLength(2);
    expect(Math.abs(buttons.bounds[0].height - buttons.bounds[1].height)).toBeLessThan(2);
    expect(buttons.bounds[0].y).toBe(buttons.bounds[1].y);
    expect(buttons.fits).toBe(true);
  });
}

for (const width of [1280, 390, 320]) {
  test('German failure toast keeps readable text and actions at width ' + width, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    const document = await (await page.request.post('/api/documents', { data: { kind: 'Quiz' } })).json();
    await page.goto('/?document=' + document.id + '&lang=de');
    await page.getByLabel('Verbindliche Aufgabenfolge (Aufgabenstellung)').fill('Ein Geographiequiz über Karten und Orientierung.');
    await page.getByText('Erweiterte Einstellungen', { exact: true }).click();
    await page.getByRole('radio', { name: /^Einfach/ }).check();
    await page.getByRole('button', { name: 'Plan speichern', exact: true }).click();
    await page.getByRole('button', { name: 'Entwurf erstellen', exact: true }).click();
    const failure = page
      .locator('[data-sonner-toast][data-type="error"]')
      .filter({ hasText: 'Letzter Versuch fehlgeschlagen' });
    await expect(failure).toBeVisible();
    await expect(failure).toContainText('Es wurden keine geeigneten Textauszüge gefunden.');
    const layout = await failure.evaluate((element) => {
      const rectangle = (node) => {
        const box = node.getBoundingClientRect();
        return { x: box.x, y: box.y, width: box.width, height: box.height };
      };
      return {
        box: rectangle(element),
        text: rectangle(element.querySelector('[data-content]')),
        buttons: [...element.querySelectorAll('.toast-action, .toast-cancel')].map(rectangle),
        fits: element.scrollWidth <= element.clientWidth,
      };
    });
    expect(layout.text.width).toBeGreaterThan(layout.box.width * 0.65);
    expect(layout.box.height).toBeLessThan(360);
    const audit = failure.getByRole('button', { name: 'Protokoll ansehen', exact: true });
    await expect(failure.getByRole('button', { name: 'Erneut versuchen', exact: true })).toBeVisible();
    await expect(audit).toBeVisible();
    for (const bounds of layout.buttons) {
      expect(bounds.y).toBeGreaterThanOrEqual(layout.text.y + layout.text.height - 1);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(layout.box.x + layout.box.width + 1);
    }
    expect(layout.fits).toBe(true);
    await page.screenshot({ path: info.outputPath('german-toast-' + width + '.png'), animations: 'disabled' });
    await failure.getByRole('button', { name: 'Close toast', exact: true }).click();
    await expect(failure).toHaveCount(0);
    await page.getByRole('tab', { name: 'Plan', exact: true }).click();
    await expect(failure).toHaveCount(0);
    await page.getByRole('tab', { name: 'Bearbeiten', exact: true }).click();
    await page.getByRole('button', { name: 'Erstellungsprotokoll', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Erstellungsprotokoll', exact: true })).toBeVisible();
  });
}
