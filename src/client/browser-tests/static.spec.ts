import {test,expect} from '@playwright/test';import {mkdirSync} from 'node:fs';
for(const width of [390,1440])test('studio information pages at '+width,async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});await page.setViewportSize({width,height:width===390?844:960});
 for(const route of ['about','contact','ring-size','delivery','terms','privacy','find-us','404','missing-page','500','care-guide']){
 if(route==='about')await page.goto('/about');else await page.evaluate(path=>{window.history.pushState({},'',path);window.dispatchEvent(new PopStateEvent('popstate'))},'/'+route);
 const expected:Record<string,string>={about:'About ShinAura',contact:'Contact the studio','ring-size':'Ring size guide',delivery:'Delivery and returns',terms:'Terms of use',privacy:'Privacy','find-us':'Find us','404':'Page not found','missing-page':'Page not found','500':'Something went wrong','care-guide':'Jewellery care guide'};await expect(page.locator('h1')).toHaveText(expected[route]);const title=await page.locator('h1').innerText({timeout:10000});await expect(page).toHaveTitle(title+' | ShinAura');expect(await page.locator('meta[name="description"]').getAttribute('content')).toBeTruthy();
 await expect(page.locator('body')).not.toContainText(/\b(prices?|grams?|gst|making|wastage|payments?)\b/i);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 }
 await page.keyboard.press('Tab');await expect(page.locator(':focus-visible')).toHaveCount(1);await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images,i=>i.decode()))});const dir='../../planning/screenshots/T11';mkdirSync(dir,{recursive:true});await page.screenshot({path:dir+'/'+width+'-care.png',animations:'disabled'});expect(errors).toEqual([]);
});
