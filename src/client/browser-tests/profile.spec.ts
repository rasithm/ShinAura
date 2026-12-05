import {test,expect} from '@playwright/test';
import {admit,sampleUser,evidence} from './evidence';
for(const width of [390,1440])test('profile checklist and optional attachment '+width,async({page})=>{
 await page.setViewportSize({width,height:width===390?844:960});await admit(page);await page.route('**/api/v1/profile',r=>r.fulfill({json:{...sampleUser,hasAadhaar:false}}));await page.route('**/api/v1/profile/enquiries',r=>r.fulfill({json:{items:[]}}));await page.goto('/profile');await expect(page.getByLabel('Address · Required')).toBeVisible();await expect(page.getByText('No enquiries yet.')).toBeVisible();await evidence(page,width,'T14');
});
