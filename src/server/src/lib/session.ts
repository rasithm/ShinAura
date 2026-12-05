import jwt from 'jsonwebtoken';
import {createHash,randomUUID} from 'node:crypto';
import {type Request,type Response} from 'express';
import {Session,User} from '../models.js';
import {env} from '../config/env.js';
export const digest=(v:string)=>createHash('sha256').update(v).digest('hex');
const cookie={httpOnly:true,secure:env.NODE_ENV==='production',sameSite:'lax' as const,path:'/'};
export const sessionCookie='sa_session';
export function clearCookie(res:Response){res.clearCookie(sessionCookie,cookie)}
export async function issueSession(res:Response,userId:string){
 const token=jwt.sign({sub:userId,jti:randomUUID()},env.JWT_SECRET,{algorithm:'HS256',expiresIn:env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn']});
 const exp=(jwt.decode(token) as jwt.JwtPayload).exp!;await Session.create({userId,tokenHash:digest(token),expiresAt:new Date(exp*1000)});
 res.cookie(sessionCookie,token,{...cookie,expires:new Date(exp*1000)});
}
export async function currentUser(req:Request){
 const token=req.cookies?.[sessionCookie];if(typeof token!=='string')return null;
 let claims;try{claims=jwt.verify(token,env.JWT_SECRET,{algorithms:['HS256']})}catch{return null}
 if(typeof claims==='string'||!claims.sub)return null;
 const active=await Session.exists({userId:claims.sub,tokenHash:digest(token),expiresAt:{$gt:new Date()},revokedAt:null});
 return active?User.findOne({_id:claims.sub,loginEnabled:true}):null;
}
export type StudioUser=NonNullable<Awaited<ReturnType<typeof currentUser>>>;
export function publicUser(user:StudioUser){
 const {fullName,email,emailVerified,phone,phoneVerified,address,pincode,role}=user;
 const required={fullName,emailVerified,phoneVerified,address,pincode};const missingFields=Object.entries(required).filter(([,v])=>!v).map(([k])=>k);
 return {id:user.id,fullName,email,emailVerified,phone,phoneVerified,address,pincode,role,missingFields,profileComplete:missingFields.length===0};
}
