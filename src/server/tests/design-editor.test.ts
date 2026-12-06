import {beforeAll,afterAll,afterEach,expect,test,vi} from 'vitest';
import {fixture,csrf} from './fixture';
import {openTestDatabase,clearTestData,closeTestDatabase} from './database';
import * as media from '../src/lib/media';
import {Design} from '../src/models';
beforeAll(openTestDatabase);afterEach(clearTestData);afterAll(closeTestDatabase);
test('primary required, image format verified, gallery removable',async()=>{
 const {client,cookie}=await fixture('admin'),url='/api/v1/admin/products';
 const create=()=>client.post(url).set(csrf).set('Cookie',cookie).field('designCode','NEW-001').field('name','Floral ring').field('category','gold');
 expect((await create()).status).toBe(400);
 expect((await create().attach('primary',Buffer.from('plain'),'sample.jpg')).status).toBe(415);
 let seq=0;const upload=vi.spyOn(media,'uploadDesignImage').mockImplementation(async()=>{const id='shinaura/designs/test-'+(++seq);return {id,url:'https://example.test/'+id+'.webp'}});
 const remove=vi.spyOn(media,'removeDesignImage').mockResolvedValue(undefined);
 try{const bytes=Buffer.from('89504e470d0a1a0a','hex'),result=await create().attach('primary',bytes,'a.png').attach('gallery',bytes,'b.png');
 expect(result.status).toBe(201);const id=result.body._id;
 expect((await client.patch(url+'/'+id).set(csrf).set('Cookie',cookie).field('removeGallery','[0]').field('version',String(result.body.__v))).status).toBe(200);
 expect((await Design.findById(id))?.gallery).toHaveLength(0);expect(remove).toHaveBeenCalledWith('shinaura/designs/test-2');
 }finally{upload.mockRestore();remove.mockRestore()}
});
