import {Router} from 'express';
import multer from 'multer';
import {z} from 'zod';
import {Enquiry,User} from '../models.js';
import {handler,challenge,consume,makeCode,limiter} from './auth.js';
import {protect} from '../lib/protected.js';
import {publicUser,type StudioUser} from '../lib/session.js';
import {uploadIdentity,removeIdentity,sniff} from '../lib/media.js';
import {deliverPhone,deliverEmail} from '../lib/delivery.js';
import {env} from '../config/env.js';
export const profile=Router();profile.use(protect);
const email=z.string().trim().email().max(254).toLowerCase(),phone=z.string().regex(/^\+[1-9]\d{7,14}$/);
const changes=z.object({fullName:z.string().trim().min(2).max(80).optional(),address:z.string().trim().min(1).max(300).optional(),pincode:z.string().regex(/^\d{6}$/).optional(),email:email.optional(),phone:phone.optional(),emailCode:z.string().regex(/^\d{6}$/).optional(),phoneCode:z.string().regex(/^\d{6}$/).optional()}).strict();
function summary(user:StudioUser){return {...publicUser(user),hasAadhaar:!!user.aadhaar?.cloudinaryPublicId}}
profile.get('/',handler(async(_req,res)=>res.json(summary(res.locals.user))));
profile.get('/enquiries',handler(async(_req,res)=>res.json({items:await Enquiry.find({userId:res.locals.user.id}).select('designCode createdAt -_id').sort({createdAt:-1}).limit(50).lean()})));
profile.post('/verify/start',limiter(3,600000),handler(async(req,res)=>{
 const input=z.union([z.object({email}).strict(),z.object({phone}).strict()]).parse(req.body);const tel='phone'in input,value=tel?input.phone:input.email;
 if(tel&&env.NODE_ENV==='production')return res.status(503).json({error:{code:'SERVICE_UNAVAILABLE',message:'Phone verification unavailable'}});
 const c=makeCode();await challenge('profile:'+res.locals.user.id+':'+value,c);await (tel?deliverPhone:deliverEmail)(value,c);return res.json({ok:true,...(tel&&env.NODE_ENV==='development'?{devPhoneCode:c}:{})})
}));
profile.patch('/',handler(async(req,res)=>{
 const user:StudioUser=res.locals.user,b=changes.parse(req.body);
 for(const k of ['email','phone'] as const){const value=b[k];if(value&&value!==user[k]){
 if(k==='phone'&&env.NODE_ENV==='production')return res.status(503).json({error:{code:'SERVICE_UNAVAILABLE',message:'Phone verification unavailable'}});
 if(!await consume('profile:'+user.id+':'+value,b[k==='phone'?'phoneCode':'emailCode']||''))return res.status(400).json({error:{code:'VALIDATION',message:'Verify your updated contact details'}});
 user[k]=value;user[k==='phone'?'phoneVerified':'emailVerified']=true}}
 for(const k of ['fullName','address','pincode'] as const)if(b[k]!==undefined)user[k]=b[k];await user.save();return res.json(summary(user))
}));
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:5*1024*1024,files:1,fields:0}});
profile.post('/aadhaar',upload.single('file'),handler(async(req,res)=>{
 if(!req.file||!sniff(req.file.buffer))return res.status(415).json({error:{code:'UNSUPPORTED_MEDIA',message:'Choose a JPEG, PNG, WebP or PDF file'}});
 const user:StudioUser=res.locals.user,old=user.aadhaar?.cloudinaryPublicId,asset=await uploadIdentity(req.file.buffer);
 let matched=false;try{matched=(await User.updateOne({_id:user.id,'aadhaar.cloudinaryPublicId':old??{$exists:false}},{$set:{aadhaar:{cloudinaryPublicId:asset.publicId,format:asset.format,uploadedAt:new Date()}}})).modifiedCount===1}finally{if(!matched)await removeIdentity(asset.publicId)}
 if(!matched)return res.status(409).json({error:{code:'CONFLICT',message:'Please reload your profile'}});if(old)await removeIdentity(old);return res.status(201).json({hasAadhaar:true})
}));
profile.delete('/aadhaar',handler(async(_req,res)=>{const user:StudioUser=res.locals.user,id=user.aadhaar?.cloudinaryPublicId;if(id){await removeIdentity(id);await User.updateOne({_id:user.id,'aadhaar.cloudinaryPublicId':id},{$unset:{aadhaar:1}})}return res.sendStatus(204)}));
