import {test,expect} from '@playwright/test';
import {admit,sampleUser,evidence} from './evidence';
for(const width of [390,1440])test('admin dashboard '+width,async({page})=>{
 await page.setViewportSize({width,height:width===390?844:960});
 await admit(page,{...sampleUser,role:'admin'});
 await page.route('**/api/v1/admin/dashboard',r=>r.fulfill({json:{users:2,complete:1,enquiries:3,requests:1}}));
 await page.goto('/admin');await expect(page.getByText('Enquiries this week')).toBeVisible();
 await evidence(page,width,'T18');
});
