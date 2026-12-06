import {Router} from 'express';import {z} from 'zod';import {handler} from './auth.js';import {protect} from '../lib/protected.js';import {CustomRequest,Settings} from '../models.js';import {env} from '../config/env.js';
export const custom=Router();
const short=z.string().trim().min(1).max(100);
const form=z.object({jewelleryType:short,metal:z.enum(['Gold','Silver','Platinum','Other']),description:z.string().trim().min(5).max(1000),occasion:short.optional(),gramsRequested:z.number().min(0.5).max(5000).optional(),targetDate:z.string().date().optional(),budgetNote:z.string().trim().max(100).optional()}).strict().refine(b=>b.metal==='Other'||b.gramsRequested!==undefined);
custom.post('/',(req,res,next)=>{if(!req.is('application/json')){res.status(415).json({error:{code:'UNSUPPORTED_MEDIA',message:'Send the written request only'}});return}next()},protect,handler(async(req,res)=>{
 const b=form.parse(req.body),user=res.locals.user;const settings=await Settings.findOne({key:'studio'}).lean();
 const priority=b.gramsRequested!==undefined&&b.gramsRequested>=(settings?.highPriorityGrams??10)?'High':'Normal';
 await CustomRequest.create({userId:user.id,fullName:user.fullName,email:user.email,phone:user.phone,productType:b.jewelleryType,metal:b.metal,description:b.description,occasion:b.occasion,desiredGrams:b.gramsRequested,targetDate:b.targetDate,budgetNote:b.budgetNote,priority});
 const summaryText=['Hello ShinAura, I would like a custom design.',b.jewelleryType+' · '+b.metal,b.description,b.gramsRequested!==undefined?'Desired weight: '+b.gramsRequested+' g':'',b.occasion,b.targetDate,b.budgetNote,user.fullName,user.phone,user.email].filter(Boolean).join('\n');
 return res.status(201).json({summaryText,waUrl:'https://wa.me/'+env.OWNER_WHATSAPP_NUMBER+'?text='+encodeURIComponent(summaryText)})
}));
