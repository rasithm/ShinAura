import {expect,test,type Page} from '@playwright/test';
import {mkdirSync} from 'node:fs';
export async function capture(page:Page,width:number,state:string,task:string){
 await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images,async i=>{i.loading='eager';await i.decode()}))});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 await expect(page.locator('body')).not.toContainText(/\b(prices?|grams?|gst|making|wastage|payments?)\b/i);
 const dir='../../planning/screenshots/'+task;mkdirSync(dir,{recursive:true});await page.screenshot({path:dir+'/'+width+'-'+state+'.png',animations:'disabled'});
}
for(const width of [390,1440])test('live catalogue filter, empty and stock states '+width,async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.setViewportSize({width,height:width===390?844:960});await page.goto('/shop/all');await expect(page.locator('.design-card').first()).toBeVisible();await page.getByRole('button',{name:'Filters',exact:true}).click();await page.keyboard.press('Tab');await capture(page,width,'filters','T09');
 await page.getByRole('combobox',{name:'Category',exact:true}).selectOption('silver');await page.getByRole('combobox',{name:'Stone',exact:true}).selectOption('Ruby');await page.getByRole('button',{name:'Apply filters'}).click();await expect(page.getByRole('heading',{name:'No designs match these filters'})).toBeVisible();await capture(page,width,'empty','T09');
 await page.getByRole('button',{name:'Clear filters',exact:true}).click();await expect(page.locator('.design-card').first()).toBeVisible();
 await page.goto('/shop/all?stockStatus=out');const card=page.locator('.design-card').first();await expect(card.getByText('Out of stock')).toBeVisible();await card.evaluate(el=>el.scrollIntoView({block:'center'}));await capture(page,width,'out-of-stock','T09');expect(errors).toEqual([]);
});
