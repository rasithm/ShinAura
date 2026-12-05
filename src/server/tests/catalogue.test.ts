import {beforeAll,afterAll,afterEach,test,expect} from 'vitest';
import express from 'express';
import request from 'supertest';
import {Design} from '../src/models';
import {catalogue} from '../src/routes/catalogue';
import {openTestDatabase,clearTestData,closeTestDatabase} from './database';
beforeAll(openTestDatabase);afterEach(clearTestData);afterAll(closeTestDatabase);
const app=express().use(catalogue);
test('visibility, stock filter, similar designs and count privacy',async()=>{
 for(const [i,visibility] of ['visible','visible','draft','invisible'].entries())await Design.create({designCode:'TEST-'+i,name:'Ring '+i,category:'gold',primaryImage:'/demo.webp',stockStatus:i===1?'out':'in',visibility});
 const list=await request(app).get('/designs?category=gold&stockStatus=out');expect(list.body.total).toBe(1);expect(list.body.items[0].designCode).toBe('TEST-1');expect(list.body.items[0]).not.toHaveProperty('orderCount');
 expect((await request(app).get('/designs/TEST-2')).status).toBe(404);expect((await request(app).get('/designs/TEST-3')).status).toBe(404);
 expect((await request(app).get('/designs/TEST-1/similar')).body.items[0].designCode).toBe('TEST-0');
 expect((await request(app).get('/designs?page=0')).status).toBe(400);
 expect((await request(app).get('/search?q=Ring')).body.designs.length).toBe(2);
});
