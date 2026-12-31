import { test, expect } from '@playwright/test';

test('opening the knowledge base does not reload the app or keep another destination active', async ({ page }) => {
  await page.goto('/?lang=de');
  const sidebar = page.locator('.sidebar');
  const classes = sidebar.getByRole('button', { name: 'Klassen', exact: true });
  const knowledgeBase = sidebar.getByRole('button', { name: 'Wissensdatenbank', exact: true });
  await expect(classes).toHaveAttribute('aria-current', 'page');
  let reloaded = false;
  page.once('load', () => { reloaded = true; });
  await knowledgeBase.click();
  await expect(page.getByRole('heading', { name: 'Meine Wissensdatenbank' })).toBeVisible();
  await expect(knowledgeBase).toHaveAttribute('aria-current', 'page');
  await expect(classes).not.toHaveAttribute('aria-current', 'page');
  expect(reloaded).toBe(false);
});

test('sidebar navigation leaves the knowledge base page', async ({ page }) => {
  await page.goto('/library?lang=de');
  await expect(page.getByRole('heading', { name: 'Meine Wissensdatenbank' })).toBeVisible();
  await page.locator('.sidebar').getByRole('button', { name: 'Klassen', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Klassen', exact: true })).toBeVisible();
  await expect(page).not.toHaveURL(/\/library/);
});

test('teacher knowledge base uploads a file and links it to a class', async ({ page }) => {
  const classroom = await (await page.request.post('/api/classes', {
    data: { title: 'Library class', subject: 'Geography', grade: '10' },
  })).json();
  await page.goto('/library?lang=de');
  await expect(page.getByRole('heading', { name: 'Meine Wissensdatenbank' })).toBeVisible();
  await page.locator('input[type=file]').setInputFiles({
    name: 'weather.txt', mimeType: 'text/plain', buffer: Buffer.from('Clouds form in moist air.'),
  });
  await expect(page.getByRole('heading', { name: 'weather.txt' })).toBeVisible();
  await page.goto('/?class=' + classroom.id + '&lang=de');
  await page.getByRole('button', { name: 'Materialien', exact: true }).click();
  await page.getByRole('button', { name: 'Aus Bibliothek hinzufügen' }).click();
  const picker = page.getByRole('dialog');
  await picker.getByRole('button', { name: 'Hinzufügen' }).click();
  await expect(page.getByText('weather.txt', { exact: true })).toBeVisible();
  await page.goto('/library?lang=de');
  await expect(page.locator('.breadcrumbs')).toContainText('Wissensdatenbank');
  const card = page.getByRole('article').filter({ hasText: 'weather.txt' });
  await expect(card).toContainText('Library class');
  await expect(card).toContainText(/TXT · \d+ Chunks/);
  await expect(card.getByRole('button', { name: 'Löschen' })).toBeDisabled();
  await expect(card).toContainText('Zuerst aus allen Klassen entfernen');
  await card.getByRole('button', { name: '+ Klasse' }).click();
  await expect(page.getByRole('dialog')).toContainText('Bereits verlinkt');
});

test('unlinked knowledge-base sources require confirmation before deletion', async ({ page }) => {
  await page.goto('/library?lang=de');
  await page.locator('input[type=file]').setInputFiles({
    name: 'unlinked.txt', mimeType: 'text/plain', buffer: Buffer.from('A standalone teaching source.'),
  });
  const card = page.getByRole('article').filter({ hasText: 'unlinked.txt' });
  await expect(card).toContainText('Noch keiner Klasse zugeordnet');
  await expect(card.getByRole('button', { name: 'Löschen' })).toBeEnabled();
  await card.getByRole('button', { name: 'Löschen' }).click();
  await expect(page.getByRole('dialog')).toContainText('Das kann nicht rückgängig gemacht werden');
  await page.getByRole('dialog').getByRole('button', { name: 'Löschen' }).click();
  await expect(card).toHaveCount(0);
});

test('library hides document copies and explains when a document retains the source', async ({ page }) => {
  const classroom = await (await page.request.post('/api/classes', {
    data: { title: 'Retained source class', subject: 'Geography', grade: '10' },
  })).json();
  const uploaded = await (await page.request.post('/api/library/upload', { multipart: {
    file: { name: 'retained-source.txt', mimeType: 'text/plain', buffer: Buffer.from('Source content for a document.') },
  } })).json();
  await expect.poll(async () => {
    const sources = await (await page.request.get('/api/library')).json();
    return sources.find((source) => source.id === uploaded.id)?.status;
  }).toBe('ready');
  await page.request.post('/api/classes/' + classroom.id + '/materials', { data: { source_id: uploaded.id } });
  await page.request.post('/api/documents', { data: {
    kind: 'Exam',
    context: { classId: classroom.id, lessonId: null },
    selection: { topics: [], materials: [{ id: uploaded.id, role: 'content' }] },
  } });
  await page.request.delete('/api/classes/' + classroom.id + '/materials/' + uploaded.id);

  await page.goto('/library?lang=de');
  const cards = page.getByRole('article').filter({ hasText: 'retained-source.txt' });
  await expect(cards).toHaveCount(1);
  await expect(cards).toContainText('Diese Quelle bleibt erhalten, weil ein Dokument sie verwendet.');
  await expect(cards.getByRole('button', { name: 'Löschen' })).toBeDisabled();
});

test('unreadable knowledge-base status explains the needed check in a tooltip', async ({ page }) => {
  const error = 'No selectable text found. Run OCR on the scanned PDF or paste the text as notes.';
  await page.route('**/api/library', (route) => route.fulfill({ json: [{
    id: 'unreadable-pdf',
    name: 'av-pruefungen.pdf',
    type: 'file',
    status: 'error',
    error,
    archived: false,
    deletable: true,
    used_by_documents: false,
    position: 1,
    file_ext: '.pdf',
    chunk_count: 0,
    linked_classes: [],
  }] }));
  await page.goto('/library?lang=de');
  const status = page.getByRole('article').filter({ hasText: 'av-pruefungen.pdf' }).getByText('Bitte prüfen', { exact: true });
  const explanation = 'Es wurde kein auswählbarer Text gefunden. Führe eine Texterkennung (OCR) durch oder füge den Text als Notizen ein.';
  await expect(status).toHaveAttribute('aria-label', 'Bitte prüfen: ' + explanation);
  await status.hover();
  await expect(page.getByRole('tooltip')).toHaveText(explanation);
});
