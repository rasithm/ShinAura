import { afterEach, afterAll, beforeAll, expect, test } from 'vitest';
import request from 'supertest';
import {openTestDatabase,closeTestDatabase,clearTestData} from './database';

import { seed } from '../src/seed/data';
import { Design, User } from '../src/models';
import bcrypt from 'bcryptjs';

const credentials={email:'studio@example.test',password:'Local!Sample42'};
afterEach(clearTestData);
beforeAll(openTestDatabase,180000);
afterAll(closeTestDatabase,30000);
test('repeat seed preserves designs and stores a hashed admin password',async()=>{
 await seed(credentials);await Design.updateOne({designCode:'SA-G-001'},{name:'Owner edit'});await seed(credentials);
 expect(await Design.countDocuments()).toBe(24);expect(await Design.exists({name:'Owner edit'})).toBeTruthy();
 const admin=await User.findOne({email:credentials.email}).select('+passwordHash').lean();
 expect(admin?.role).toBe('admin');expect(await bcrypt.compare(credentials.password,admin!.passwordHash)).toBe(true);
},60000);
test('public config allowlist and mutation protections',async()=>{
 Object.assign(process.env,{JWT_SECRET:'integration-only-signing-secret-32-bytes',SMTP_HOST:'smtp.example.test',SMTP_PORT:'587',SMTP_USER:'test',SMTP_PASS:'test',SMTP_FROM:'test@example.test',OWNER_WHATSAPP_NUMBER:'10000000000'});
 const {app}=await import('../src/app');const response=await request(app).get('/api/v1/config');
 expect(response.status).toBe(200);expect(response.body.ownerWhatsAppNumber).toBe(process.env.OWNER_WHATSAPP_NUMBER);expect(response.body).not.toHaveProperty('SMTP_PASS');
 expect((await request(app).post('/api/v1/missing')).status).toBe(403);
 expect((await request(app).get('/api/v1/health')).body.db).toBe('connected');
});
