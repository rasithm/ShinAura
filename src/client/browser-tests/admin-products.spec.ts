import {test,expect} from '@playwright/test';
import {admit,sampleUser,evidence} from './evidence';
for(const width of [390,1440])test('studio product actions '+width,async({page})=>{
 await page.setViewportSize({width,height:width===390?844:960});await admit(page,{...sampleUser,role:'admin'});
 await page.route('**/api/v1/admin/products?*',r=>r.fulfill({json:{total:1,items:[{_id:'demo',name:'Floral band',designCode:'DEMO',primaryImage:'/images/demo/brand/shinaura-monogram.webp',category:'gold',stockStatus:'in',visibility:'visible',likeCount:2,orderCount:1,updatedAt:'2026-12-06'}]}}));
 await page.goto('/admin/designs');await expect(page.getByText('Floral band')).toBeVisible();await evidence(page,width,'T20');
 await page.getByLabel('Select Floral band').check();await expect(page.getByText('Hide selected')).toBeEnabled();
 page.once('dialog',d=>d.dismiss());await page.getByText('Delete selected').click();await expect(page.getByText('Floral band')).toBeVisible();
});
