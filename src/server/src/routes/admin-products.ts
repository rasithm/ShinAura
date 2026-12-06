import {editor} from './design-editor.js';
import {Router} from 'express';
import {z} from 'zod';
import {Design,AuditLog,categories} from '../models.js';
import {handler} from './auth.js';
import {removeDesignImage} from '../lib/media.js';

export const adminProducts=Router();
export const productId=z.string().regex(/^[0-9a-f]{24}$/i);
const text=z.string().trim().max(100).optional();
const stock=z.enum(['in','out']);
const visibility=z.enum(['visible','invisible','draft']);
const filters=z.object({category:z.enum(categories).optional(),stock:stock.optional(),visibility:visibility.optional(),metal:text,stone:text,occasion:text,gender:text,productType:text,search:text,from:z.string().date().optional(),to:z.string().date().optional(),sort:z.enum(['updated','name','enquiries','likes']).default('updated'),page:z.coerce.number().int().min(1).max(100000).default(1)}).strict();
adminProducts.get('/',handler(async(req,res)=>{
 const p=filters.parse(req.query),query:Record<string,unknown>={deletedAt:null};
 for(const key of ['category','visibility','metal','stone','occasion','gender','productType'] as const){if(p[key])query[key]=p[key]}
 if(p.stock)query.stockStatus=p.stock;
 if(p.search){const literal=Array.from(p.search,c=>'\\^$.*+?()[]{}|'.includes(c)?'\\'+c:c).join('');query.$or=['name','designCode'].map(key=>({[key]:{$regex:literal,$options:'i'}}))}
 if(p.from||p.to)query.updatedAt={...(p.from?{$gte:new Date(p.from)}:{}),...(p.to?{$lt:new Date(Date.parse(p.to)+86400000)}:{})};
 const field={name:'name',updated:'updatedAt',enquiries:'orderCount',likes:'likeCount'}[p.sort];
 const [items,total]=await Promise.all([Design.find(query).select('-cloudinaryIds -gallery -description -careNotes').sort({[field]:p.sort==='name'?1:-1,_id:1}).skip(20*(p.page-1)).limit(20).lean(),Design.countDocuments(query)]);
 return res.json({items,total});
}));
for(const action of ['visibility','stock'] as const)adminProducts.patch('/:id/'+action,handler(async(req,res)=>{
 const _id=productId.parse(req.params.id);
 const update=action==='stock'?z.object({stockStatus:stock}).strict().parse(req.body):z.object({visibility}).strict().parse(req.body);
 const session=await Design.startSession();
 try{const found=await session.withTransaction(async()=>{
 const result=await Design.updateOne({_id,deletedAt:null},{$set:update},{session});
 if(!result.matchedCount)return false;
 await AuditLog.create([{actorId:res.locals.user.id,operation:'design.'+action,targetType:'Design',targetId:_id}],{session});
 return true;});return res.sendStatus(found?204:404)}finally{await session.endSession()}
}));
adminProducts.delete('/:id',handler(async(req,res)=>{
 const _id=productId.parse(req.params.id);
 const session=await Design.startSession();
 try{await session.withTransaction(async()=>{
 const result=await Design.updateOne({_id,deletedAt:null},{$set:{deletedAt:new Date()}},{session});
 if(result.modifiedCount)await AuditLog.create([{actorId:res.locals.user.id,operation:'design.delete',targetType:'Design',targetId:_id}],{session});
 })}finally{await session.endSession()}
 const design=await Design.findById(_id);
 if(!design)return res.sendStatus(404);
 for(const asset of new Set([...design.cloudinaryIds,...design.pendingMedia])){
 await removeDesignImage(asset);await Design.updateOne({_id},{$pull:{cloudinaryIds:asset,pendingMedia:asset}});
 }
 return res.sendStatus(204);
}));

adminProducts.use(editor);
