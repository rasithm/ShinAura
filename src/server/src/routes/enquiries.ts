import {Router} from 'express';import mongoose from 'mongoose';import {z} from 'zod';
import {handler} from './auth.js';import {protect} from '../lib/protected.js';import {publicUser} from '../lib/session.js';import {Design,Enquiry} from '../models.js';import {env} from '../config/env.js';
export const enquiries=Router();enquiries.use(protect);
enquiries.post('/whatsapp',handler(async(req,res)=>{
 const {designCodes}=z.object({designCodes:z.array(z.string().max(64).regex(/^[\w-]+$/)).min(1).max(20)}).strict().parse(req.body);
 const codes=[...new Set(designCodes)],user=publicUser(res.locals.user);
 if(!user.profileComplete)return res.status(409).json({error:{code:'PROFILE_INCOMPLETE',message:'Complete your profile',details:{missingFields:user.missingFields}}});
 const lines=await mongoose.connection.transaction(async session=>{
 const designs=await Design.find({designCode:{$in:codes},deletedAt:null,visibility:'visible',stockStatus:'in'}).session(session);
 if(designs.length!==codes.length)return null;
 const text=['Hello ShinAura, I would like to enquire about these designs.'];
 for(const code of codes){const design=designs.find(d=>d.designCode===code)!;
 const images=[...new Set([design.primaryImage,...design.gallery])].slice(0,3);
 text.push('',design.name+' ('+code+')',new URL('/product/'+code,env.CLIENT_ORIGIN).href,...images.map(p=>new URL(p,env.CLIENT_ORIGIN).href));
 await Enquiry.create([{userId:user.id,designId:design.id,designCode:code}],{session});
 const unique=await Enquiry.distinct('userId',{designId:design.id}).session(session);await Design.updateOne({_id:design.id},{$set:{orderCount:unique.length}},{session});
 }return text
 });
 if(!lines)return res.status(409).json({error:{code:'CONFLICT',message:'One or more designs are unavailable. Choose an available design.'}});
 lines.push('',user.fullName,user.phone!,user.email,user.address!,user.pincode!,'Please share the cost and timeline for these designs. Thank you.');
 return res.status(201).json({url:'https://wa.me/'+env.OWNER_WHATSAPP_NUMBER+'?text='+encodeURIComponent(lines.join('\n'))})
}));
