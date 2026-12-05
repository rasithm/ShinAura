import { expect, test } from '@playwright/test';
test('studio story and reduced-motion carousel', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const region = page.getByRole('region', { name: 'Latest designs' }),
    track = region.getByRole('list');
  await expect(track.getByRole('listitem')).toHaveCount(6);
  await expect(page.locator('.process-grid li')).toHaveCount(5);
  await page.clock.install();
  await page.clock.runFor(4000);
  expect(await track.evaluate((el) => el.scrollLeft)).toBe(0);
  await region.getByRole('button', { name: 'Next designs' }).click();
  await expect
    .poll(() => track.evaluate((el) => el.scrollLeft))
    .toBeGreaterThan(0);
  await expect(
    page.getByRole('link', { name: 'Bridal', exact: true }).last(),
  ).toHaveAttribute('href', '/shop/all?occasion=Bridal');
});
test('latest designs advances automatically and pauses on request', async ({
  page,
}) => {
  await page.goto('/');
  const track = page.locator('.design-track');
  await expect
    .poll(() => track.evaluate((el) => el.scrollLeft), { timeout: 8000 })
    .toBeGreaterThan(0);
  await page.getByRole('button', { name: 'Pause carousel' }).click();
  await expect(
    page.getByRole('button', { name: 'Resume carousel' }),
  ).toBeVisible();
});
