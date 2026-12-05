import {Router,type Request,type Response,type RequestHandler} from 'express';
import {rateLimit} from 'express-rate-limit';
import {randomInt,createHmac,timingSafeEqual} from 'node:crypto';
import bcrypt from 'bcryptjs';
import {z} from 'zod';
import {User,Session,Otp} from '../models.js';
import {env} from '../config/env.js';
import {issueSession,clearCookie,currentUser,publicUser,digest,sessionCookie} from '../lib/session.js';
import {deliverEmail,deliverPhone} from '../lib/delivery.js';
import {safeReturnTo} from '../lib/returnTo.js';
export const auth=Router();
const email=z.string().trim().email().max(254).toLowerCase(),phone=z.string().regex(/^\+[1-9]\d{7,14}$/),code=z.string().regex(/^\d{6}$/);
const identity=z.object({email,phone}).strict(),password=z.string().min(8).max(72).regex(/[A-Z]/).regex(/[a-z]/).regex(/\d/).regex(/[^a-zA-Z0-9]/).refine(s=>Buffer.byteLength(s)<=72);
const verify=identity.extend({fullName:z.string().trim().min(2).max(80),password,emailCode:code,phoneCode:code,address:z.string().trim().max(300).optional(),pincode:z.string().regex(/^\d{6}$/).optional()});
const issue=(res:Response,status:number,code:string,message:string)=>res.status(status).json({error:{code,message}});
export const handler=(fn:(req:Request,res:Response)=>Promise<unknown>):RequestHandler=>(req,res,next)=>{fn(req,res).catch(e=>{if(e instanceof z.ZodError)issue(res,400,'VALIDATION','Check the information entered');else if(e?.code===11000)issue(res,409,'CONFLICT','Account unavailable');else next(e)})};
export function limiter(limit:number,windowMs:number,keyGenerator?: (req:Request)=>string){return rateLimit({limit,windowMs,keyGenerator,standardHeaders:'draft-7',legacyHeaders:false,message:{error:{code:'RATE_LIMITED',message:'Please try again later'}}})}
const normalize=(v:unknown)=>String(v??'').trim().toLowerCase().slice(0,254);
const otpLimit=limiter(3,600000,req=>digest(normalize(req.body?.email)));
export const makeCode=()=>String(randomInt(1000000)).padStart(6,'0');
const hashCode=(key:string,value:string)=>createHmac('sha256',env.JWT_SECRET).update(key+'|'+value).digest('hex');
export async function challenge(key:string,value:string){await Otp.findOneAndUpdate({challengeKey:key},{$set:{challengeKey:key,codeHash:hashCode(key,value),expiresAt:new Date(Date.now()+600000),attempts:0}},{upsert:true})}
export async function consume(key:string,value:string){
 const doc=await Otp.findOneAndUpdate({challengeKey:key,attempts:{$lt:5},expiresAt:{$gt:new Date()}},{$inc:{attempts:1}}).select('+codeHash');
 if(!doc?.codeHash||!timingSafeEqual(Buffer.from(doc.codeHash),Buffer.from(hashCode(key,value))))return false;
 return (await Otp.deleteOne({_id:doc._id,codeHash:doc.codeHash})).deletedCount===1
}
function acceptable(p:string,name:string,mail:string){return ![name,mail,mail.split('@')[0]].filter(v=>v.length>=2).some(v=>p.toLowerCase().includes(v.toLowerCase()))}
auth.post('/register/start',limiter(12,600000),otpLimit,handler(async(req,res)=>{
 const b=identity.parse(req.body);if(env.NODE_ENV==='production')return issue(res,503,'SERVICE_UNAVAILABLE','Phone verification is currently unavailable');
 const a=makeCode(),p=makeCode(),key='register:'+b.email+':'+b.phone;await challenge(key,a+':'+p);
 try{await deliverEmail(b.email,a);await deliverPhone(b.phone,p)}catch{return issue(res,503,'SERVICE_UNAVAILABLE','Verification delivery unavailable')}
 return res.json({ok:true,...(env.NODE_ENV==='development'?{devPhoneCode:p}:{})})
}));
auth.post('/register/verify',handler(async(req,res)=>{
 const b=verify.parse(req.body);if(env.NODE_ENV==='production')return issue(res,503,'SERVICE_UNAVAILABLE','Phone verification is currently unavailable');
 if(!acceptable(b.password,b.fullName,b.email))return issue(res,400,'VALIDATION','Choose a different password');
 if(!await consume('register:'+b.email+':'+b.phone,b.emailCode+':'+b.phoneCode))return issue(res,400,'VALIDATION','Invalid or expired verification code');
 const user=await User.create({email:b.email,phone:b.phone,fullName:b.fullName,address:b.address,pincode:b.pincode,emailVerified:true,phoneVerified:true,passwordHash:await bcrypt.hash(b.password,12)});
 await issueSession(res,user.id);return res.status(201).json(publicUser(user))
}));
const dummy=bcrypt.hashSync('timing-only-local-placeholder',12);
auth.post('/login',limiter(5,900000),limiter(5,900000,r=>digest(normalize(r.body?.identifier))),handler(async(req,res)=>{
 const b=z.object({identifier:z.string().trim().min(1).max(254),password:z.string().min(1).max(128),returnTo:z.string().max(2048).optional()}).strict().parse(req.body);
 const user=await User.findOne({$or:[{email:normalize(b.identifier)},{phone:b.identifier}]}).select('+passwordHash');
 const valid=await bcrypt.compare(b.password,user?.passwordHash??dummy);
 if(!user?.loginEnabled||!valid)return issue(res,401,'UNAUTHENTICATED','Unable to sign in');
 await issueSession(res,user.id);user.lastLoginAt=new Date();await user.save();return res.json({...publicUser(user),returnTo:safeReturnTo(b.returnTo)})
}));
auth.get('/me',handler(async(req,res)=>{const user=await currentUser(req);if(!user)return issue(res,401,'UNAUTHENTICATED','Sign in required');return res.json(publicUser(user))}));
auth.post('/logout',handler(async(req,res)=>{const token=req.cookies?.[sessionCookie];if(typeof token==='string')await Session.updateOne({tokenHash:digest(token)},{$set:{revokedAt:new Date()}});clearCookie(res);return res.sendStatus(204)}));
auth.post('/password/reset/start',limiter(12,600000),otpLimit,handler(async(req,res)=>{
 const b=z.object({email}).strict().parse(req.body);if(await User.exists({email:b.email,loginEnabled:true})){const c=makeCode();await challenge('reset:'+b.email,c);await deliverEmail(b.email,c)}return res.json({ok:true})
}));
auth.post('/password/reset/verify',handler(async(req,res)=>{
 const b=z.object({email,emailCode:code,password}).strict().parse(req.body);const user=await User.findOne({email:b.email,loginEnabled:true});
 if(!user||!acceptable(b.password,user.fullName,b.email)||!await consume('reset:'+b.email,b.emailCode))return issue(res,400,'VALIDATION','Unable to reset password');
 await Session.updateMany({userId:user.id},{$set:{revokedAt:new Date()}});user.passwordHash=await bcrypt.hash(b.password,12);await user.save();clearCookie(res);return res.json({ok:true})
}));
