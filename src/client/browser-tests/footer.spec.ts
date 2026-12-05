import {expect,test} from '@playwright/test';
test('footer uses the public config response',async({page})=>{
 await page.route('**/api/v1/config', r=>r.fulfill({json:{email:'studio@example.test',instagramHandle:'sample_studio'}}));await page.goto('/');
 await expect(page.getByRole('contentinfo').getByRole('link',{name:'studio@example.test'})).toHaveAttribute('href','mailto:studio@example.test');await expect(page.getByRole('link',{name:'@sample_studio'})).toBeVisible();
});
