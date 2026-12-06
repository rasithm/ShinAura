import {beforeAll,afterAll,afterEach,expect,test} from 'vitest';
import bcrypt from 'bcryptjs';
import {randomUUID} from 'node:crypto';
import {openTestDatabase,clearTestData,closeTestDatabase} from './database';
import {fixture,csrf} from './fixture';
import {AuditLog} from '../src/models';
beforeAll(openTestDatabase);afterEach(clearTestData);afterAll(closeTestDatabase);
test.each(['customer','admin'])('admin access for %s',async role=>{
 const {client,cookie,user}=await fixture(role);
 const password=randomUUID();user.passwordHash=await bcrypt.hash(password,4);await user.save();
 const path='/api/v1/admin';
 expect((await client.get(path+'/dashboard')).status).toBe(401);
 const login=await client.post(path+'/login').set(csrf).send({email:user.email,password});
 const dashboard=await client.get(path+'/dashboard').set('Cookie',cookie);
 expect(login.status).toBe(role==='admin'?200:403);
 expect(dashboard.status).toBe(role==='admin'?200:403);
 if(role==='admin'){expect(dashboard.body).toEqual({users:0,complete:0,enquiries:0,requests:0});expect(await AuditLog.exists({operation:'admin.login',actorId:user.id})).toBeTruthy()}
});
