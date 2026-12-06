import {beforeAll,afterAll,afterEach,expect,test,vi} from 'vitest';
import {openTestDatabase,clearTestData,closeTestDatabase} from './database';
import * as media from '../src/lib/media';
import {fixture,csrf} from './fixture';
import {User,Session,AuditLog} from '../src/models';
beforeAll(openTestDatabase);afterEach(clearTestData);afterAll(closeTestDatabase);
test('admin filters, exports and disables a customer with an audit trail',async()=>{
 const {client,cookie}=await fixture('admin');
 const customer=await User.create({fullName:'Sample Customer',email:'sample@example.test',phone:'9012345678',passwordHash:'fixture-only'});
 await Session.create({userId:customer.id,tokenHash:'fixture-hash',expiresAt:new Date(Date.now()+60000)});
 const path='/api/v1/admin/users',detail=path+'/'+customer.id;
 const get=(url:string)=>client.get(url).set('Cookie',cookie);
 expect((await get(path+'?search=Sample&status=incomplete')).body.total).toBe(1);
 expect((await get(path+'?status=complete')).body.total).toBe(0);
 expect((await get(path+'?format=csv')).text).toContain('Sample Customer');
 expect((await get(detail)).body.user.email).toBe(customer.email);
 expect((await get(detail+'/aadhaar')).status).toBe(404);
 await User.updateOne({_id:customer.id},{$set:{aadhaar:{format:'png',cloudinaryPublicId:'test/private'}}});
 const signed=vi.spyOn(media,'signedIdentity').mockReturnValue('https://example.test/temporary-view');
 try{const response=await get(detail+'/aadhaar');expect(response.status).toBe(200);expect(response.headers['cache-control']).toBe('no-store');expect(signed).toHaveBeenCalledWith('test/private','png');expect(await AuditLog.exists({targetId:customer.id,operation:'aadhaar.view'})).toBeTruthy()}finally{signed.mockRestore()}
 expect((await client.patch(detail+'/login').set(csrf).set('Cookie',cookie).send({enabled:false})).status).toBe(204);
 expect((await Session.findOne({userId:customer.id}))?.revokedAt).toBeTruthy();
 expect(await AuditLog.countDocuments({targetId:customer.id})).toBeGreaterThanOrEqual(2);
});
