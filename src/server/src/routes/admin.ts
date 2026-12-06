import {adminProducts} from './admin-products.js';
import {adminUsers} from './admin-users.js';
import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { AuditLog, CustomRequest, Enquiry, User } from '../models.js';
import { protect, adminOnly } from '../lib/protected.js';
import { issueSession, publicUser } from '../lib/session.js';
import { handler, limiter } from './auth.js';

export const admin = Router();
export function audit(actorId:string,operation:string,targetType:string,targetId:string){
 return AuditLog.create({actorId,operation,targetType,targetId});
}
const dummyHash = bcrypt.hashSync('timing-comparison',12);
admin.post('/login',limiter(5,900000),handler(async(req,res)=>{
 const {email,password}=z.object({email:z.string().email().max(254),password:z.string().min(1).max(128)}).strict().parse(req.body);
 const user=await User.findOne({email:email.trim().toLowerCase()}).select('+passwordHash');
 const valid=await bcrypt.compare(password,user?.passwordHash??dummyHash);
 if(!valid||!user?.loginEnabled)return res.status(401).json({error:{code:'UNAUTHENTICATED',message:'Unable to sign in'}});
 if(user.role!=='admin')return res.status(403).json({error:{code:'FORBIDDEN',message:'Admin access required'}});
 await audit(user.id,'admin.login','User',user.id);
 user.lastLoginAt=new Date();await user.save();
 await issueSession(res,user.id);return res.json(publicUser(user));
}));
admin.use(protect,adminOnly,limiter(120,60000));
admin.get('/dashboard',handler(async(req,res)=>{
 z.object({}).strict().parse(req.query);
 const customers={role:'customer'};
 const filled={ $type:'string', $ne:'' };
 const [users,complete,enquiries,requests]=await Promise.all([
 User.countDocuments(customers),
 User.countDocuments({...customers,emailVerified:true,phoneVerified:true,fullName:filled,address:filled,pincode:filled}),
 Enquiry.countDocuments({createdAt:{$gte:new Date(Date.now()-7*86400000)}}),
 CustomRequest.countDocuments({status:'new'})
 ]);
 return res.json({users,complete,enquiries,requests});
}));

admin.use('/users',adminUsers);

admin.use('/products',adminProducts);
