import {beforeAll,afterAll,afterEach,expect,test,vi} from 'vitest';
import {fixture,csrf} from './fixture';
import {openTestDatabase,clearTestData,closeTestDatabase} from './database';
import {Design} from '../src/models';
import * as media from '../src/lib/media';
beforeAll(openTestDatabase);afterEach(clearTestData);afterAll(closeTestDatabase);
test('filter, stock, visibility and retryable design deletion',async()=>{
 const {client,cookie}=await fixture('admin');
 const design=await Design.create({designCode:'TEST-R01',category:'gold',name:'Sample Ring',primaryImage:'/images/demo/ring.webp',cloudinaryIds:['shinaura/designs/sample']});
 const base='/api/v1/admin/products',path=base+'/'+design.id;
 expect((await client.get(base+'?category=gold&search=Ring').set('Cookie',cookie)).body.total).toBe(1);
 expect((await client.patch(path+'/visibility').set(csrf).set('Cookie',cookie).send({visibility:'visible'})).status).toBe(204);
 expect((await client.patch(path+'/stock').set(csrf).set('Cookie',cookie).send({stockStatus:'out'})).status).toBe(204);
 const remove=vi.spyOn(media,'removeDesignImage').mockRejectedValueOnce(Error('Temporary failure')).mockResolvedValue(undefined);
 try{
 expect((await client.delete(path).set(csrf).set('Cookie',cookie)).status).toBeGreaterThanOrEqual(500);
 expect((await client.get(base).set('Cookie',cookie)).body.total).toBe(0);
 expect((await client.delete(path).set(csrf).set('Cookie',cookie)).status).toBe(204);
 expect(remove).toHaveBeenCalledWith('shinaura/designs/sample');
 expect((await Design.findById(design.id))?.cloudinaryIds).toHaveLength(0);
 }finally{remove.mockRestore()}
});
