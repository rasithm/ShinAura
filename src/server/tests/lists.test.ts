import {test,expect,beforeAll,afterAll,afterEach} from 'vitest';
import {openTestDatabase,clearTestData,closeTestDatabase} from './database';
import {fixture,csrf} from './fixture';
import {Design} from '../src/models';
beforeAll(openTestDatabase);afterEach(clearTestData);afterAll(closeTestDatabase);
test('lists require a login and repeat adds persist only once',async()=>{
 const {client,cookie}=await fixture();await Design.create({designCode:'TEST-R',name:'Ring',category:'silver',primaryImage:'/demo.webp',visibility:'visible'});
 for(const path of ['/api/v1/likes','/api/v1/card']){
 expect((await client.get(path)).status).toBe(401);
 for(let n=0;n<2;n++)expect((await client.post(path).set(csrf).set('Cookie',cookie).send({designCode:'TEST-R'})).status).toBe(200);
 expect((await client.get(path).set('Cookie',cookie)).body.items).toHaveLength(1);
 expect((await client.delete(path+'/TEST-R').set(csrf).set('Cookie',cookie)).status).toBe(204);
 expect((await client.get(path).set('Cookie',cookie)).body.items).toHaveLength(0)}
});
