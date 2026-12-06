import {test,expect} from '@playwright/test';
import {admit,sampleUser,evidence} from './evidence';
for(const width of [390,1440])test('customer search '+width,async({page})=>{
 await page.setViewportSize({width,height:width===390?844:960});await admit(page,{...sampleUser,role:'admin'});
 await page.route('**/api/v1/admin/users?*',r=>r.fulfill({json:r.request().url().includes('search=absent')?{total:0,items:[]}:{total:1,items:[{...sampleUser,enquiries:0,loginEnabled:true}]}}));
 await page.goto('/admin/users');await expect(page.getByText(sampleUser.fullName)).toBeVisible();await evidence(page,width,'T19');
 await page.getByLabel('Search',{exact:true}).fill('absent');await page.getByText('Apply filters').click();await expect(page.getByText('No customers match these filters.')).toBeVisible();
});
