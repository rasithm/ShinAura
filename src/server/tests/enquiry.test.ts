import {test,expect,beforeAll,afterAll,afterEach} from 'vitest';
import {openTestDatabase,clearTestData,closeTestDatabase} from './database';import {fixture,csrf} from './fixture';import {Design,Enquiry} from '../src/models';
beforeAll(openTestDatabase);afterEach(clearTestData);afterAll(closeTestDatabase);
test('WhatsApp gated handoff records enquiries and counts unique customers',async()=>{
 const {client,user,cookie}=await fixture(),url='/api/v1/enquiries/whatsapp',body={designCodes:['TEST-G']};
 const d=await Design.create({name:'Sample ring',designCode:'TEST-G',category:'gold',visibility:'visible',primaryImage:'/images/demo/example.webp'});
 expect((await client.post(url).set(csrf).send(body)).status).toBe(401);
 expect((await client.post(url).set(csrf).set('Cookie',cookie).send(body)).body.error.code).toBe('PROFILE_INCOMPLETE');
 await user.updateOne({address:'Test street',pincode:'600001'});
 for(let n=0;n<2;n++){const r=await client.post(url).set(csrf).set('Cookie',cookie).send(body);expect(r.status).toBe(201);const link=new URL(r.body.url);expect(link.hostname).toBe('wa.me');expect(link.searchParams.get('text')).toContain('Sample ring (TEST-G)');expect(link.searchParams.get('text')).toContain('Test street')}
 expect(await Enquiry.countDocuments()).toBe(2);expect((await Design.findById(d.id))?.orderCount).toBe(1);
 expect((await client.post(url).set(csrf).set('Cookie',cookie).send({designCodes:Array(21).fill('TEST-G')})).status).toBe(400)
});
