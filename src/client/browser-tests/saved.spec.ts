import {test,expect} from '@playwright/test';import {admit,evidence} from './evidence';
for(const width of [390,1440])test('saved collection and remove '+width,async({page})=>{
 await page.setViewportSize({width,height:width===390?844:960});await admit(page);await page.route('**/api/v1/card',r=>r.fulfill({json:{items:[]}}));await page.route('**/api/v1/likes',r=>r.fulfill({json:{items:[{name:'Petal ring',designCode:'SA-G-001',category:'gold',metal:'Gold',stockStatus:'in',primaryImage:'/images/demo/carousel/carousel-01-ring.webp'}]}}));
 await page.route('**/api/v1/likes/SA-G-001',r=>r.fulfill({status:204}));await page.goto('/likes');await expect(page.getByRole('heading',{name:'Petal ring'})).toBeVisible();await evidence(page,width,'T15');await page.getByRole('button',{name:'Unlike Petal ring'}).click();await expect(page.getByRole('heading',{name:'No liked designs yet'})).toBeVisible()
});
