import { expect, test } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { until } from './fixtures.mjs';

test('AI activity shows saved document type guidance without a document link', async ({ page }) => {
  const title = 'Guidance activity ' + randomUUID();
  const uploaded = await (await page.request.post('/api/library/upload', { multipart: {
    file: { name: 'guidance-rules.txt', mimeType: 'text/plain', buffer: Buffer.from('Exam format and marking rules.') },
  } })).json();
  await expect.poll(async () => {
    const sources = await (await page.request.get('/api/library')).json();
    return sources.find((source) => source.id === uploaded.id)?.status;
  }).toBe('ready');
  const proposal = await (await page.request.post('/api/document-types/guidance/suggest', { data: {
    sourceId: uploaded.id, title, currentGuidance: '',
  } })).json();
  const activity = await (await page.request.get('/api/audit?query=' + encodeURIComponent(title))).json();
  const run = activity.items.find((item) => item.title === title && item.activityKind === 'documentTypeGuidance');
  const systemPrompt = 'Propose concise, reusable teacher guidance for creating documents. '.repeat(60);
  await page.route('/api/audit/' + run.id, (route) => route.fulfill({ json: { id: run.id, modelRequests: [{
    name: 'Ollama document type guidance', body: { model: 'local:8b', stream: false, think: false,
      format: { type: 'object' }, options: { temperature: 0.5 }, messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: JSON.stringify({ currentGuidance: 'Existing requirements',
          passages: [{ passage: 1, text: 'Source passage for requirements.' }] }) },
      ] },
  }] } }));
  await page.goto('/?view=audit&lang=en&query=' + encodeURIComponent(title));
  await expect(page.getByLabel('Search audit records')).toHaveValue(title);
  const row = page.getByRole('row').filter({ hasText: title });
  await expect(row.getByText('Document type guidance · guidance-rules.txt')).toBeVisible();
  await row.getByRole('button', { name: new RegExp('^Guidance activity') }).click();
  const detail = page.getByRole('dialog');
  await expect(detail.getByText('Generated guidance')).toHaveCount(0);
  await expect(detail.getByText(proposal.guidance)).toHaveCount(0);
  await expect(detail.getByText('guidance-rules.txt', { exact: true })).toBeVisible();
  await expect(detail.getByText('What the model received')).toBeVisible();
  await expect(detail.getByText('guidance-rules.txt · 1')).toBeVisible();
  await detail.getByText('guidance-rules.txt · 1').click();
  await expect(detail.getByText('Source passage for requirements.', { exact: true })).toBeVisible();
  await detail.getByText('Ollama document type guidance').click();
  await expect(detail.getByText(systemPrompt, { exact: true })).toBeHidden();
  await detail.getByText('system', { exact: true }).click();
  const prompt = detail.getByText(systemPrompt, { exact: true });
  await expect(prompt).toBeVisible();
  const promptSize = await prompt.evaluate((element) => ({ height: element.getBoundingClientRect().height,
    scrollHeight: element.scrollHeight, clientHeight: element.clientHeight,
    width: element.getBoundingClientRect().width, scrollWidth: element.scrollWidth,
    whiteSpace: getComputedStyle(element).whiteSpace }));
  expect(promptSize.whiteSpace).toBe('pre-wrap');
  expect(promptSize.height).toBeLessThan(220);
  expect(promptSize.scrollHeight).toBeGreaterThan(promptSize.clientHeight);
  expect(promptSize.scrollWidth).toBeLessThanOrEqual(promptSize.width);
  await expect(detail.getByRole('button', { name: 'See document' })).toHaveCount(0);
  await expect(detail.getByText('Assessment settings')).toHaveCount(0);
});

test('global audit shows model runs, filters them and opens a document audit', async ({ page }) => {
  const document = await (await page.request.post('/api/documents', { data: { kind: 'Exam' } })).json();
  const marker = 'Audit browser fixture ' + randomUUID();
  const settings = {
    ...document.settings,
    brief: { ...document.settings.brief, topics: marker, brief: 'A generated assessment for the audit page.' },
  };
  const updated = await (
    await page.request.patch('/api/documents/' + document.id, {
      data: { edit: document.edit, settings, draft: document.draft },
    })
  ).json();
  const job = await (
    await page.request.post('/api/documents/' + document.id + '/jobs', {
      headers: { 'Idempotency-Key': randomUUID() },
      data: { edit: updated.edit, settings },
    })
  ).json();
  await until(async () =>
    (await (await page.request.get('/api/documents/' + document.id + '/jobs')).json()).find(
      (row) => row.id === job.id && ['succeeded', 'failed'].includes(row.stage),
    ),
  );

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?view=audit&lang=en');
  await expect(page.getByRole('heading', { name: 'Audit', exact: true })).toBeVisible();
  const table = page.getByRole('table');
  const row = table.getByRole('row').filter({ hasText: marker + ' · Exam' });
  await expect(row.getByText('Classroom templates (demo)', { exact: true })).toBeVisible();
  await expect(table.getByRole('columnheader', { name: 'Generation parameters', exact: true })).toHaveCount(0);
  await expect(table.getByRole('columnheader', { name: 'Run configuration', exact: true })).toHaveCount(0);
  await expect(table.getByRole('columnheader', { name: 'Review usage', exact: true })).toHaveCount(0);
  await expect(page.getByLabel('Filter by stage')).toHaveValue('all');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.getByLabel('Search audit records').fill(marker);
  await page.getByLabel('Filter by stage').selectOption('succeeded');
  await expect(row.getByText('succeeded', { exact: true })).toBeVisible();
  await expect(page.getByText('Reported for 0 of 1 runs', { exact: true })).toHaveCount(2);

  await row.getByRole('checkbox').check();
  const label = 'Delete selected runs';
  await page.getByRole('button', { name: label }).click();
  const confirmation = page.getByRole('dialog', { name: label });
  await confirmation.getByRole('button', { name: label }).click();
  await expect(confirmation.getByRole('listitem')).toContainText('Runs linked to versions');
  await confirmation.getByRole('button', { name: 'Cancel' }).click();
  await row.getByRole('checkbox').uncheck();
  await row.getByRole('button', { name: new RegExp('^' + marker) }).click();
  const detailSheet = page.getByRole('dialog');
  await expect(detailSheet).toBeVisible();
  await expect(detailSheet.getByRole('heading', { name: 'Token usage', exact: true })).toBeVisible();
  await expect(detailSheet.getByRole('heading', { name: 'Assessment settings', exact: true })).toBeVisible();
  await expect(detailSheet.getByText('The provider did not report token usage.', { exact: true })).toBeVisible();
  await expect(detailSheet.getByText('Generation parameters', { exact: true })).toBeVisible();
  await expect(detailSheet.getByRole('heading', { name: 'Retrieval settings', exact: true })).toBeVisible();
  await expect(detailSheet.getByRole('heading', { name: 'Retrieval query', exact: true })).toBeVisible();
  await expect(detailSheet.getByRole('heading', { name: 'Selected source chunks', exact: true })).toBeVisible();
  await expect(detailSheet.getByRole('heading', { name: 'What the model received', exact: true })).toBeVisible();
  await expect(detailSheet.getByText('Model input was not recorded for this attempt.', { exact: true })).toBeVisible();
  await expect(detailSheet.getByText('Classroom templates (demo)', { exact: true })).toBeVisible();
  const seeDocument = detailSheet.locator('.dialog-heading').getByRole('button', { name: 'See document', exact: true });
  await expect(seeDocument).toBeVisible();
  const edgeGap = await seeDocument.evaluate((button) => {
    const card = button.closest('.drawer-panel').querySelector('section');
    return Math.abs(button.getBoundingClientRect().right - card.getBoundingClientRect().right);
  });
  expect(edgeGap).toBeLessThan(1);
  await seeDocument.click();
  const audit = page.getByRole('dialog', { name: 'Generation audit', exact: true });
  const run = audit.getByRole('button', { name: /^Draft generation/ });
  await expect(audit).toBeVisible();
  await expect(page).toHaveURL(new RegExp('run=' + job.id));
  await expect(run).toHaveAttribute('aria-expanded', 'true');
  await page.reload();
  await expect(run).toHaveAttribute('aria-expanded', 'true');
  await audit.getByRole('button', { name: 'Close dialog' }).click();
  await page.getByRole('button', { name: 'Generation audit', exact: true }).click();
  await run.click();
  await audit.getByText('Brief and options', { exact: true }).click();
  const activity = (response) => response.url().endsWith('/api/documents/' + document.id + '/activity');
  await page.waitForResponse(activity);
  await page.waitForResponse(activity);
  await expect(run).toHaveAttribute('aria-expanded', 'true');
  await expect(audit.getByText(settings.brief.brief, { exact: true })).toBeVisible();
});

test('audit refresh keeps the last results and retry requests the failed page', async ({ page }) => {
  const pages = [];
  let unavailable = false;
  await page.route('**/api/audit?*', (route) => {
    const number = Number(new URL(route.request().url()).searchParams.get('page'));
    pages.push(number);
    if (unavailable) return route.fulfill({ status: 503, json: { message: 'Audit unavailable' } });
    const item = {
      id: String(number),
      title: 'Run on page ' + number,
      model: 'Demo',
      stage: 'succeeded',
      created: '2026-01-02T03:04:00Z',
      settings: { kind: 'Exam' },
    };
    return route.fulfill({
      json: {
        items: [item],
        page: number,
        pageSize: 10,
        total: 11,
        hasMore: number === 1,
        totals: { runs: 11, input: 0, output: 0, reported: { input: 1, output: 0 } },
      },
    });
  });
  await page.goto('/?view=audit&lang=en');
  await expect(page.getByRole('button', { name: /^Run on page 1/ })).toBeVisible();
  unavailable = true;
  await page.getByRole('button', { name: 'Refresh runs' }).click();
  await expect(page.getByRole('alert')).toContainText('Showing the last loaded runs.');
  await expect(page.getByRole('button', { name: /^Run on page 1/ })).toBeVisible();
  await page.getByRole('button', { name: 'Next page' }).click();
  await expect(page.getByRole('alert')).toContainText('Audit unavailable');
  await expect(page.getByRole('button', { name: /^Run on page 1/ })).toHaveCount(0);
  unavailable = false;
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByRole('button', { name: /^Run on page 2/ })).toBeVisible();
  expect(pages).toEqual([1, 1, 2, 2]);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?view=audit&lang=de');
  await expect(page.getByRole('button', { name: 'Läufe aktualisieren' })).toBeEnabled();
  await expect(page.getByText('Gefundene Läufe', { exact: true })).toBeVisible();
  await expect(page.getByLabel('Nach Status filtern')).toHaveValue('all');
  await expect(page.getByText('Gemeldet für 1 von 11 Läufen')).toBeVisible();
  await expect(page.getByText('Gemeldet für 0 von 11 Läufen')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
