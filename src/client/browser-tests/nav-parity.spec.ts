import {test,expect} from '@playwright/test';
import {mkdirSync,readFileSync} from 'node:fs';
for(const width of [390,1440])test('navigation trigger parity '+width,async({page})=>{
 await page.setViewportSize({width,height:width===390?844:960});await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/about');await page.evaluate(()=>document.fonts.ready);
 const dir='../../planning/screenshots/tailwind';mkdirSync(dir,{recursive:true});const phase=process.env.SHINAURA_PARITY||'after';
 async function compare(bytes:Buffer,state:string){if(phase==='after')expect(bytes.equals(readFileSync(dir+'/'+width+'-'+state+'-before.png'))).toBe(true)}
 async function screen(state:string){const bytes=await page.screenshot({path:dir+'/'+width+'-'+state+'-'+phase+'.png',animations:'disabled'});await compare(bytes,state)}
 await screen('page');const trigger=page.locator('button[aria-label="Open menu"]');
 // Exercise the same button even where the desktop header ordinarily hides it.
 if(width===1440)await trigger.evaluate(b=>b.style.display='inline-flex');
 await trigger.focus();await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');await expect(trigger).toBeFocused();await screen('focus');await trigger.hover();await screen('hover');
 await trigger.evaluate(b=>(b as HTMLButtonElement).disabled=true);await screen('disabled');await trigger.evaluate(b=>(b as HTMLButtonElement).disabled=false);await trigger.click();await expect(page.getByRole('dialog')).toBeVisible();await page.keyboard.press('Escape');await expect(trigger).toBeFocused();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
});
