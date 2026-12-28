import { expect, test } from '@playwright/test';
import { randomUUID } from 'node:crypto';

const summary = (job, overrides = {}) => ({
  id: job.id,
  stage: 'generating',
  model: job.model,
  created: job.created,
  settings: { rag: job.settings.rag, questionId: job.settings.questionId },
  hasPreview: false,
  ...overrides,
});

test('a poll started before generation cannot clear and replay its notification', async ({ page }) => {
  const doc = await (await page.request.post('/api/documents', { data: { kind: 'Quiz' } })).json();
  expect(
    (
      await page.request.patch('/api/documents/' + doc.id, {
        data: {
          edit: doc.edit,
          settings: { ...doc.settings, brief: { ...doc.settings.brief, brief: 'Create a geography quiz.' } },
          draft: null,
        },
      })
    ).ok(),
  ).toBe(true);
  let job;
  let holdPoll = false;
  let held = false;
  let polls = 0;
  let release;
  const pollGate = new Promise((resolve) => {
    release = resolve;
  });
  await page.route('**/api/documents/' + doc.id + '/jobs', async (route) => {
    const response = await route.fetch();
    job = { ...(await response.json()), stage: 'generating' };
    return route.fulfill({ response, json: job });
  });
  await page.route('**/api/documents/' + doc.id + '/activity', async (route) => {
    const response = await route.fetch();
    const activity = await response.json();
    if (holdPoll && !held) {
      held = true;
      await pollGate;
      return route.fulfill({ response, json: { ...activity, jobs: [] } });
    }
    if (job) polls++;
    return route.fulfill({ response, json: { ...activity, jobs: job ? [summary(job)] : [] } });
  });
  await page.goto('/?document=' + doc.id + '&view=brief&lang=de');
  await expect(page.getByRole('button', { name: 'Entwurf erstellen', exact: true })).toBeEnabled();
  holdPoll = true;
  await expect.poll(() => held).toBe(true);
  await page.getByRole('button', { name: 'Entwurf erstellen', exact: true }).click();
  const writing = page.locator('[data-sonner-toast]').filter({ hasText: 'Dein Entwurf wird geschrieben' });
  await expect(writing).toHaveCount(1);
  const originalNode = await writing.elementHandle();
  release();
  await expect.poll(() => polls).toBeGreaterThan(1);
  await expect(writing).toHaveCount(1);
  expect(await originalNode.evaluate((element) => element.isConnected)).toBe(true);
});

test('a delayed generation response does not repeat the writing notification', async ({ page }) => {
  const doc = await (await page.request.post('/api/documents', { data: { kind: 'Quiz' } })).json();
  expect(
    (
      await page.request.patch('/api/documents/' + doc.id, {
        data: {
          edit: doc.edit,
          settings: { ...doc.settings, brief: { ...doc.settings.brief, brief: 'Create a geography quiz.' } },
          draft: null,
        },
      })
    ).ok(),
  ).toBe(true);
  let job;
  let release;
  const responseGate = new Promise((resolve) => {
    release = resolve;
  });
  let polls = 0;
  await page.route('**/api/documents/' + doc.id + '/jobs', async (route) => {
    const response = await route.fetch();
    job = await response.json();
    await responseGate;
    return route.fulfill({ response, json: job });
  });
  await page.route('**/api/documents/' + doc.id + '/activity', async (route) => {
    const response = await route.fetch();
    const activity = await response.json();
    if (job) {
      polls++;
      return route.fulfill({ response, json: { ...activity, jobs: [summary(job)] } });
    }
    return route.fulfill({ response, json: { ...activity, jobs: [] } });
  });
  await page.goto('/?document=' + doc.id + '&view=brief&lang=de');
  await page.getByRole('button', { name: 'Entwurf erstellen', exact: true }).click();
  const writing = page.locator('[data-sonner-toast]').filter({ hasText: 'Dein Entwurf wird geschrieben' });
  await expect(writing).toHaveCount(1);
  const originalNode = await writing.elementHandle();
  release();
  const priorPolls = polls;
  await expect.poll(() => polls).toBeGreaterThan(priorPolls + 1);
  await expect(writing).toHaveCount(1);
  expect(await originalNode.evaluate((element) => element.isConnected)).toBe(true);
  await page.unrouteAll({ behavior: 'wait' });
});

test('a validation failure offers an AI fix and a fresh retry', async ({ page }) => {
  const doc = await (await page.request.post('/api/documents', { data: { kind: 'Quiz' } })).json();
  expect(
    (
      await page.request.patch('/api/documents/' + doc.id, {
        data: {
          edit: doc.edit,
          settings: { ...doc.settings, brief: { ...doc.settings.brief, brief: 'Create a geography quiz.' } },
          draft: null,
        },
      })
    ).ok(),
  ).toBe(true);

  const points = 'The generated points did not add up to 60. Create tasks and rubrics totaling exactly 60.';
  const finding = 'Missing substantive tasks for AFB II: Anwendung und Analyse. Missing substantive tasks for AFB III: Transfer und Bewertung. ' + points;
  const submissions = [];
  const jobs = [];
  await page.route('**/api/documents/' + doc.id + '/jobs', async (route) => {
    if (route.request().method() !== 'POST') return route.continue();
    const body = route.request().postDataJSON();
    submissions.push(body);
    const job = {
      id: randomUUID(),
      stage: 'queued',
      created: new Date().toISOString(),
      model: 'test-model',
      promptVersion: 'assessment-v9',
      parameters: { temperature: 0.2, seed: 42, numPredict: 5500 },
      settings: body.settings,
      sources: [],
      evidence: [],
      warnings: [],
    };
    jobs.push(job);
    return route.fulfill({ json: job });
  });
  await page.route('**/api/documents/' + doc.id + '/activity', async (route) => {
    const response = await route.fetch();
    const activity = await response.json();
    const latest = jobs.at(-1);
    if (!latest) return route.fulfill({ response, json: { ...activity, jobs: [] } });
    const result =
      jobs.length <= 2
        ? { stage: 'failed', error: jobs.length === 1 ? finding : points, repairable: true }
        : { stage: 'generating' };
    return route.fulfill({ response, json: { ...activity, jobs: [summary(latest, result)] } });
  });

  await page.goto('/?document=' + doc.id + '&view=brief&lang=en');
  await page.getByRole('button', { name: /Generate.*draft/ }).click();
  const errorToast = page.locator('[data-sonner-toast]').filter({ hasText: 'Last attempt failed' });
  await expect(errorToast).toBeVisible();
  await expect(errorToast.getByRole('button', { name: 'Fix with AI' })).toBeVisible();
  await expect(errorToast.getByRole('button', { name: 'Retry' })).toBeVisible();
  const panel = page.locator('.plan-generate-panel');
  await expect(panel).toContainText(finding);
  await errorToast.getByRole('button', { name: 'Fix with AI' }).click();
  await expect.poll(() => submissions.length).toBe(2);
  expect(submissions[1].settings.repairFinding).toBe(finding);
  await expect(errorToast).toBeVisible();
  await expect(panel).toContainText(points);
  await expect(panel).not.toContainText('AFB III:');
  await page.reload();
  await expect(panel).toContainText(points);
  await expect(panel.getByRole('button', { name: 'Fix with AI' })).toBeVisible();
  await panel.getByRole('button', { name: 'Retry' }).click();
  await expect.poll(() => submissions.length).toBe(3);
  expect(submissions[2].settings.repairFinding).toBeUndefined();
  await expect(panel).not.toContainText(points);
});
