import { expect, test } from '@playwright/test';
import { seedExam } from './exam-fixture.mjs';

const labels = {
  en: {
    navigation: ['Knowledge base', 'Today', 'Classes', 'Documents', 'Document types', 'Assessments', 'AI activity'],
    types: 'Document types',
    submissions: 'Submissions'
  },
  de: {
    navigation: ['Wissensdatenbank', 'Heute', 'Klassen', 'Dokumente', 'Dokumenttypen', 'Leistungsnachweise', 'KI-Aktivität'],
    types: 'Dokumenttypen',
    submissions: 'Abgaben'
  }
};

for (const lang of ['en', 'de']) {
  for (const [device, width, height] of [['desktop', 1440, 900], ['tablet', 820, 1024], ['phone', 390, 844]]) {
    test.describe(lang + ' ' + device, () => {
      test.use({ locale: lang === 'de' ? 'de-DE' : 'en-US', viewport: { width, height }, hasTouch: width < 1024 });

      test('teacher navigation, lesson preparation and approved assessment', async ({ page }, info) => {
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        const copy = labels[lang];
        const [, today, classes, documents, types, assessments, activity] = copy.navigation;
        const main = page.getByRole('main');
        const trigger = page.locator('.mobile-menu-trigger');
        const menu = page.getByRole('dialog');
        const nav = page.getByRole('navigation').filter({ has: page.getByRole('button', { name: today, exact: true }) });
        const snapshot = async name => {
          await page.evaluate(() => document.fonts.ready);
          expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
          await page.screenshot({ path: info.outputPath(name + '.png'), animations: 'disabled', fullPage: true });
        };
        async function navigate(name) {
          if (width < 1024) await trigger.click();
          await expect(nav.getByRole('button')).toHaveText(copy.navigation);
          await nav.getByRole('button', { name, exact: true }).click();
          await expect(menu).toHaveCount(0);
        }

        const title = 'Algebra ' + lang + ' ' + device;
        const created = await page.request.post('/api/classes', { data: { title, subject: 'Mathematics', grade: '7' } });
        expect(created.ok()).toBe(true);
        const classroom = await created.json();
        const date = await page.evaluate(() => new Date().toLocaleDateString('sv-SE'));
        const lesson = await page.request.post('/api/classes/' + classroom.id + '/lessons', {
          data: { title: 'Quadratic equations ' + title, date },
        });
        expect(lesson.ok()).toBe(true);
        const { path, edit, doc } = await seedExam(page, false, classroom.id, title);
        const res = await page.request.post(path + '/versions', { data: { edit, kind: 'Ready' } });
        expect(res.ok()).toBeTruthy();

        await page.goto('/?view=today&lang=' + lang);
        await expect(page.locator('html')).toHaveAttribute('lang', lang);
        await expect(main.getByRole('heading', { name: today, exact: true })).toBeVisible();
        const scheduled = main.getByRole('button', { name: new RegExp('^Quadratic equations ' + title) });
        await expect(scheduled).toBeVisible();
        await expect(main.getByText(title, { exact: true }).first()).toBeVisible();
        await snapshot('today');
        await scheduled.click();
        await expect(main.getByRole('heading', { name: 'Quadratic equations ' + title })).toBeVisible();
        await page.goBack();
        await expect(scheduled).toBeVisible();

        if (width < 1024) {
          await trigger.focus();
          await page.keyboard.press('Enter');
          await expect(menu).toBeVisible();
          await page.keyboard.press('Escape');
          await expect(menu).toHaveCount(0);
          await expect(trigger).toBeFocused();
        } else {
          await expect(trigger).toBeHidden();
        }
        await navigate(assessments);
        await main.getByRole('searchbox').fill(title);
        const row = main.getByRole('row').filter({ hasText: title });
        await expect(row).toHaveCount(1);
        await expect(row.getByText(title, { exact: true }).first()).toBeVisible();
        const metadata = row.getByRole('cell').nth(2);
        expect((await metadata.boundingBox()).width).toBeGreaterThan(90);
        const headers = main.getByRole('columnheader');
        expect(await headers.evaluateAll(cells => cells.every(cell => cell.scrollWidth <= cell.clientWidth + 1))).toBe(true);
        const checkbox = row.getByRole('checkbox');
        await checkbox.check();
        await expect(main.locator('.data-table-action-bar')).toBeVisible();
        await expect(page).toHaveURL(/view=assessments/);
        const label = lang === 'de' ? 'Ausgewählte Leistungsnachweise löschen' : 'Delete selected assessments';
        await main.getByRole('button', { name: label }).click();
        const confirmation = page.getByRole('dialog', { name: label });
        await expect(confirmation.getByRole('listitem')).toContainText(title);
        await snapshot('confirm');
        await confirmation.getByRole('button', { name: lang === 'de' ? 'Abbrechen' : 'Cancel' }).click();
        await checkbox.uncheck();
        await expect(main.locator('.data-table-action-bar')).toHaveCount(0);
        const submissions = row.getByRole('button', { name: new RegExp(copy.submissions, 'i') });
        await expect(submissions).toBeVisible();
        await snapshot('assessments');
        await submissions.click();
        await expect(page).toHaveURL(new RegExp('document=' + doc.id + '&view=submissions'));
        await expect(main.getByRole('heading', { name: copy.submissions, exact: true })).toBeVisible();
        await snapshot('submissions');
        await navigate(documents);
        await navigate(types);
        await expect(main.getByRole('heading', { name: copy.types, exact: true })).toBeVisible();
        await expect(page).toHaveURL(/view=types/);
        if (width < 1024) await trigger.click();
        await expect(nav.getByRole('button', { name: types, exact: true })).toHaveAttribute('aria-current', 'page');
        await expect(nav.getByRole('button', { name: documents, exact: true })).not.toHaveAttribute('aria-current', 'page');
        if (width < 1024) {
          await page.keyboard.press('Escape');
          await expect(menu).toHaveCount(0);
        }
        await navigate(activity);
        await expect(main.getByRole('heading', { level: 1 })).toBeVisible();
        await snapshot('activity');
        await navigate(classes);
        await expect(main.getByRole('heading', { name: classes, exact: true })).toBeVisible();
        await snapshot('classes');
        expect(errors).toEqual([]);
      });
    });
  }
}

test('deleting selected assessments retains only the protected exam with an explanation', async ({ page }) => {
  const title = 'Deletion scope ' + Date.now();
  const approved = await seedExam(page, false, undefined, title + ' approved');
  const draft = await seedExam(page, false, undefined, title + ' draft');
  const response = await page.request.post(approved.path + '/versions', { data: { edit: approved.edit, kind: 'Ready' } });
  expect(response.ok()).toBe(true);
  await page.goto('/?view=assessments&lang=en');
  const main = page.getByRole('main');
  await main.getByRole('searchbox').fill(title);
  const rows = main.getByRole('row').filter({ hasText: title });
  await expect(rows).toHaveCount(2);
  for (const row of await rows.all()) await row.getByRole('checkbox').check();
  const label = 'Delete selected assessments';
  await main.getByRole('button', { name: label }).click();
  const dialog = page.getByRole('dialog', { name: label });
  await expect(dialog.getByRole('listitem')).toHaveCount(2);
  await dialog.getByRole('button', { name: label }).click();
  await expect(dialog.getByRole('alert')).toBeVisible();
  await expect(dialog.getByRole('listitem')).toHaveCount(1);
  await expect(dialog.getByRole('listitem')).toContainText('approved exam is protected');
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await expect(rows).toHaveCount(1);
  await expect(rows.getByRole('checkbox')).toBeChecked();
  expect((await page.request.get(draft.path)).status()).toBe(404);
  expect((await page.request.get(approved.path)).ok()).toBe(true);
});
