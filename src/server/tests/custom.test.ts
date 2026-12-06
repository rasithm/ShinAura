import {test,expect,beforeAll,afterAll,afterEach} from 'vitest';import {openTestDatabase,clearTestData,closeTestDatabase} from './database';import {fixture,csrf} from './fixture';import {CustomRequest} from '../src/models';
beforeAll(openTestDatabase);afterEach(clearTestData);afterAll(closeTestDatabase);
test('custom request accepts text only, requires metal weight and prioritises it',async()=>{
 const {client,cookie}=await fixture(),path='/api/v1/custom-requests',b={jewelleryType:'Ring',metal:'Gold',description:'A floral ring for everyday wear'};
 expect((await client.post(path).set(csrf).set('Cookie',cookie).attach('file',Buffer.from('test'),'demo.jpg')).status).toBe(415);
 expect((await client.post(path).set(csrf).set('Cookie',cookie).send(b)).status).toBe(400);
 expect((await client.post(path).set(csrf).set('Cookie',cookie).send({...b,gramsRequested:8,image:'data:image/png;base64,invalid'})).status).toBe(400);
 const normal=await client.post(path).set(csrf).set('Cookie',cookie).send({...b,gramsRequested:8});expect(normal.status).toBe(201);expect((await CustomRequest.findOne())?.priority).toBe('Normal');
 const r=await client.post(path).set(csrf).set('Cookie',cookie).send({...b,gramsRequested:10});expect(r.status).toBe(201);expect(new URL(r.body.waUrl).hostname).toBe('wa.me');expect(await CustomRequest.countDocuments()).toBe(2);expect((await CustomRequest.findOne({desiredGrams:10}))?.priority).toBe('High');
});
