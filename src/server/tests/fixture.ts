import request from 'supertest';
import jwt from 'jsonwebtoken';
import {createHash,randomUUID} from 'node:crypto';
import {User,Session} from '../src/models';
export const csrf={Origin:'http://localhost:5173','X-Requested-With':'ShinAura'};
export async function fixture(role='customer'){
 Object.assign(process.env,{JWT_SECRET:'integration-only-32-byte-signing-material',SMTP_HOST:'example.test',SMTP_PORT:'587',SMTP_USER:'test',SMTP_PASS:'test',SMTP_FROM:'test@example.test',CLIENT_ORIGIN:csrf.Origin,OWNER_WHATSAPP_NUMBER:'10000000000'});
 const {app}=await import('../src/app');
 const user=await User.create({fullName:'Demo Customer',email:randomUUID()+'@example.test',passwordHash:'fixture',role,phone:'+12025550123',phoneVerified:true,emailVerified:true});
 const token=jwt.sign({sub:user.id,jti:randomUUID()},process.env.JWT_SECRET!,{expiresIn:'1h'});
 await Session.create({userId:user.id,tokenHash:createHash('sha256').update(token).digest('hex'),expiresAt:new Date(Date.now()+3600000)});
 return {client:request(app),cookie:'sa_session='+token,user,app}
}
