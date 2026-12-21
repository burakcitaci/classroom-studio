import { expect, test } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { until } from './fixtures.mjs';

test('global audit shows model runs, filters them and opens a document audit', async ({ page }) => {
  const document = await (
    await page.request.post('/api/documents', { data: { kind: 'Exam' } })
  ).json();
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
  await expect(page.getByText('Classroom templates (demo)', { exact: true })).toBeVisible();
  await expect(page.getByText(marker + ' · Exam')).toBeVisible();
  const table = page.getByRole('table');
  await expect(table.getByRole('columnheader', { name: 'Generation parameters', exact: true })).toHaveCount(0);
  await expect(table.getByRole('columnheader', { name: 'Run configuration', exact: true })).toHaveCount(0);
  await expect(table.getByRole('columnheader', { name: 'Review usage', exact: true })).toHaveCount(0);
  await expect(page.getByLabel('Filter by stage')).toHaveValue('all');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.getByLabel('Search audit records').fill(marker);
  await expect(page.getByText(marker + ' · Exam')).toBeVisible();
  await page.getByLabel('Filter by stage').selectOption('succeeded');
  await expect(page.getByRole('table').getByText('succeeded', { exact: true })).toBeVisible();

  await table.getByRole('button', { name: new RegExp(marker) }).click();
  const detailSheet = page.getByRole('dialog');
  await expect(detailSheet).toBeVisible();
  await expect(detailSheet.getByRole('heading', { name: 'Token usage', exact: true })).toBeVisible();
  await expect(detailSheet.getByRole('heading', { name: 'Assessment settings', exact: true })).toBeVisible();
  await expect(detailSheet.getByText('The provider did not report token usage.', { exact: true })).toBeVisible();
  await expect(detailSheet.getByText('Generation parameters', { exact: true })).toBeVisible();
  await expect(detailSheet.getByRole('heading', { name: 'Retrieval settings', exact: true })).toBeVisible();
  await expect(detailSheet.getByText('Classroom templates (demo)', { exact: true })).toBeVisible();
  await detailSheet.getByRole('button', { name: 'See document', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Generation audit', exact: true })).toBeVisible();
});
