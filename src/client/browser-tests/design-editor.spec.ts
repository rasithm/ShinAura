import {test,expect} from '@playwright/test';
import {admit,sampleUser,evidence} from './evidence';
for(const width of [390,1440])test('design editor '+width,async({page})=>{
 await page.setViewportSize({width,height:width===390?844:960});await admit(page,{...sampleUser,role:'admin'});
 await page.goto('/admin/designs/new');await expect(page.getByRole('heading',{name:'Create design'})).toBeVisible();await page.getByLabel('Primary image').setInputFiles('public/images/demo/brand/shinaura-monogram.webp');await expect(page.getByAltText('Primary image preview')).toBeVisible();await evidence(page,width,'T21');
});
