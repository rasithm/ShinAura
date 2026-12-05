import { expect, test } from '@playwright/test';
import { mkdirSync } from 'node:fs';
for (const width of [390, 768, 1440]) {
  test('landing at ' + width, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) });
    await page.setViewportSize({ width, height: width === 390 ? 844 : 960 });
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.evaluate(async () => { await document.fonts.ready; await Promise.all(Array.from(document.images, async img => {img.loading='eager'; await img.decode()})) });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.locator('body')).not.toContainText(/\b(prices?|grams?|gst|making|wastage|payments?)\b/i);
    await page.keyboard.press('Tab');
    expect(await page.locator(':focus-visible').count()).toBe(1);
    if (process.env.SHINAURA_CAPTURE) {
      const dir = '../../planning/screenshots/' + process.env.SHINAURA_CAPTURE;
      mkdirSync(dir, {recursive:true});
      if (process.env.SHINAURA_CAPTURE === 'T06') await page.screenshot({path:dir+'/'+width+'-viewport.png',animations:'disabled'});
      await page.screenshot({path: dir + '/' + width + '.png', fullPage:true, animations:'disabled'});
    }
    expect(errors).toEqual([]);
  });
}
