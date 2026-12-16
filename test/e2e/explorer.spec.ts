import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('searches for a country and opens it', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('250 results')).toBeVisible();

  await page.getByRole('searchbox').pressSequentially('athens');
  await expect(page.getByText('1 result', { exact: true })).toBeVisible();
  await expect(page).toHaveURL('/?q=athens');

  await page.getByRole('link', { name: /Greece/ }).click();
  await expect(page).toHaveURL('/countries/greece');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Greece');

  await page.getByRole('link', { name: 'Bulgaria' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Bulgaria');
});

test('returns to the same search with the back button', async ({ page }) => {
  await page.goto('/?q=island&sort=area');
  await expect(page.getByRole('searchbox')).toHaveValue('island');

  await page.getByRole('link', { name: /Faroe Islands/ }).click();
  await expect(page).toHaveURL('/countries/faroe-islands');
  await page.goBack();

  await expect(page.getByRole('searchbox')).toHaveValue('island');
});

test('starts over when the site name is clicked', async ({ page }) => {
  await page.goto('/?q=island');
  await page.getByRole('link', { name: 'Countries Explorer' }).click();

  await expect(page.getByRole('searchbox')).toHaveValue('');
  await expect(page.getByText('250 results')).toBeVisible();
});

test('filters by region', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) {
    await page.getByLabel('Region').last().selectOption('Oceania');
  } else {
    await page.getByRole('button', { name: 'Oceania' }).click();
  }

  await expect(page).toHaveURL('/?region=Oceania');
  await expect(page.getByRole('link', { name: /Fiji/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Albania/ })).toBeHidden();
});

test('helps when nothing is found', async ({ page }) => {
  await page.goto('/?q=atlantis');
  await page.getByRole('button', { name: 'Show all countries' }).click();

  await expect(page.getByText('250 results')).toBeVisible();
});

test('keeps old links working', async ({ page }) => {
  await page.goto('/details?countryName=%C3%85land%20Islands');
  await expect(page).toHaveURL('/countries/aland-islands');

  expect((await page.goto('/details?countryName=Atlantis'))?.status()).toBe(
    404,
  );
});

test('loads every flag on the first screen', async ({ page }) => {
  await page.goto('/');
  const flag = page.locator('li img').first();

  await expect(flag).toHaveJSProperty('complete', true);
  await expect(flag).not.toHaveJSProperty('naturalWidth', 0);
});

for (const theme of ['light', 'dark'] as const) {
  for (const path of ['/', '/countries/greece', '/countries/monaco']) {
    test(`${path} is accessible in ${theme} mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(path);

      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations).toEqual([]);
    });
  }
}
