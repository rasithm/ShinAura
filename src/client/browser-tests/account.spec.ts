import {test,expect} from '@playwright/test';import {mkdirSync} from 'node:fs';
for(const width of [390,1440])test('sign-in and safe return '+width,async({page})=>{
 await page.setViewportSize({width,height:width===390?844:960});await page.goto('/signin?returnTo=/product/SA-G-001');
 await page.getByRole('button',{name:'Forgot password?'}).click();await expect(page.getByRole('heading',{name:'Reset password'})).toBeVisible();await page.getByRole('button',{name:'Register',exact:true}).click();await expect(page.getByLabel('Phone with country code')).toBeVisible();await page.getByRole('button',{name:'Sign in',exact:true}).first().click();
 await page.keyboard.press('Tab');await expect(page.locator(':focus-visible')).toHaveCount(1);
 await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images,i=>i.decode()))});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 await expect(page.locator('body')).not.toContainText(/\b(prices?|grams?|gst|making|wastage|payments?)\b/i);
 const dir='../../planning/screenshots/T13';mkdirSync(dir,{recursive:true});await page.screenshot({path:dir+'/'+width+'.png'});
 await page.route('**/api/v1/auth/login',r=>r.fulfill({json:{id:'sample',fullName:'Sample',missingFields:[],profileComplete:true}}));await page.getByLabel('Email or phone').fill('guest@example.test');await page.getByLabel('Password',{exact:true}).fill('Example!42');await page.locator('form').getByRole('button',{name:'Sign in'}).click();await expect(page).toHaveURL(/\/product\/SA-G-001$/)
});
