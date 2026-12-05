import {test,expect,beforeAll,afterAll,afterEach,vi} from 'vitest';
import {openTestDatabase,clearTestData,closeTestDatabase} from './database';
import {fixture,csrf} from './fixture';
vi.mock('../src/lib/media',()=>({uploadIdentity:async()=>({publicId:'test/identity',format:'pdf'}),removeIdentity:vi.fn(),sniff:(b:Buffer)=>b.subarray(0,5).toString()==='%PDF-'?'pdf':null}));
beforeAll(openTestDatabase);afterEach(clearTestData);afterAll(closeTestDatabase);
test('profile completion, optional private attachment and removal',async()=>{
 const {client,cookie}=await fixture();const path='/api/v1/profile';
 expect((await client.get(path)).status).toBe(401);
 const changed=await client.patch(path).set(csrf).set('Cookie',cookie).send({address:'Sample street',pincode:'600001'});expect(changed.body.profileComplete).toBe(true);
 expect((await client.post(path+'/aadhaar').set(csrf).set('Cookie',cookie).attach('file',Buffer.from('not an image'),'image.jpg')).status).toBe(415);
 expect((await client.post(path+'/aadhaar').set(csrf).set('Cookie',cookie).attach('file',Buffer.from('%PDF-test'),'sample.pdf')).status).toBe(201);
 const saved=await client.get(path).set('Cookie',cookie);expect(saved.body.hasAadhaar).toBe(true);expect(JSON.stringify(saved.body)).not.toContain('test/identity');
 expect((await client.delete(path+'/aadhaar').set(csrf).set('Cookie',cookie)).status).toBe(204);
});
