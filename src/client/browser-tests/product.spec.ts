import {expect,test} from '@playwright/test';
import {mkdirSync} from 'node:fs';
for(const width of [390,1440])test('live product gallery and sign-in return path '+width,async({page})=>{
 const errors:string[]=[];page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});page.on('pageerror',e=>errors.push(e.message));
 await page.setViewportSize({width,height:width===390?844:960});await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/product/SA-G-001');await expect(page.getByRole('heading',{name:'Petal ring',level:1})).toBeVisible();
 const thumb=page.getByRole('button',{name:'Show view 2'});await thumb.click();await expect(thumb).toHaveAttribute('aria-pressed','true');await page.getByLabel('Previous view').click();await expect(page.getByLabel('Show view 1')).toHaveAttribute('aria-pressed','true');await page.getByLabel('Enlarge image').click();await expect(page.getByRole('dialog')).toBeVisible();await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);
 await page.getByLabel('Enlarge image').focus();await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images,async img=>{img.loading='eager';await img.decode()}))});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);await expect(page.locator('body')).not.toContainText(/\b(prices?|grams?|gst|making|wastage|payments?)\b/i);
 const dir='../../planning/screenshots/T10';mkdirSync(dir,{recursive:true});await page.screenshot({path:dir+'/'+width+'-gallery.png',animations:'disabled'});await expect(page.getByRole('link',{name:'Sign in to buy'}).first()).toHaveAttribute('href','/signin?returnTo=%2Fproduct%2FSA-G-001');expect(errors).toEqual([]);
});
