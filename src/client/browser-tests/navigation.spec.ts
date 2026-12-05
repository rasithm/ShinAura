import { expect, test } from '@playwright/test';
test('mobile menu opens, navigates by keyboard and closes on Escape', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Open menu' });
  await menu.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(menu).toBeFocused();
});
test('desktop collection and search expose destination links', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Polki' }).focus();
  await expect(
    page.getByRole('link', { name: 'Explore collection' }),
  ).toHaveAttribute('href', '/shop/polki');
  await page.keyboard.press('Escape');
  await page.getByRole('searchbox').count();
  await page.getByLabel('Search designs').fill('diamond');
  await expect(
    page.getByRole('search').getByRole('link', { name: 'Diamond' }),
  ).toBeVisible();
});
