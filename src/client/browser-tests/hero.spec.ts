import {test,expect} from '@playwright/test';
test('hero controls, dismissible announcement and six category links',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Next hero image'}).click();await expect(page.getByText('Diamond detail',{exact:true})).toBeVisible();
 await expect(page.getByRole('region',{name:'Shop by category'}).getByRole('link')).toHaveCount(7);
 await page.getByRole('button',{name:'Dismiss announcement'}).click();await expect(page.getByRole('button',{name:'Dismiss announcement'})).toHaveCount(0);
});
