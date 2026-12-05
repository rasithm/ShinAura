import {Router} from 'express';
import {z} from 'zod';
import {Design,Like,CardItem} from '../models.js';
import {protect} from '../lib/protected.js';
import {handler} from './auth.js';
const code=z.string().min(1).max(64).regex(/^[A-Za-z0-9-]+$/);
export function listRouter(kind:'likes'|'card'){
 const router=Router(),model=kind==='likes'?Like:CardItem;router.use(protect);
 router.get('/',handler(async(_req,res)=>{
 const rows=await model.find({userId:res.locals.user.id}).sort({createdAt:-1}).lean();
 const designs=await Design.find({_id:{$in:rows.map(r=>r.designId)},visibility:'visible',deletedAt:null}).select('designCode name category metal stone productType stockStatus primaryImage hoverImage').lean();
 return res.json({items:rows.flatMap(r=>designs.filter(d=>String(d._id)===String(r.designId)).map(({_id,...item})=>({...item,id:String(_id)})))})
 }));
 router.post('/',handler(async(req,res)=>{
 const {designCode}=z.object({designCode:code}).strict().parse(req.body);const d=await Design.findOne({designCode,visibility:'visible',deletedAt:null});
 if(!d)return res.status(404).json({error:{code:'NOT_FOUND',message:'Design unavailable'}});
 const filter={userId:res.locals.user.id,designId:d.id};await model.updateOne(filter,{$setOnInsert:filter},{upsert:true});
 if(kind==='likes')await Design.updateOne({_id:d.id},{$set:{likeCount:await Like.countDocuments({designId:d.id})}});
 return res.json({ok:true})
 }));
 router.delete('/:code',handler(async(req,res)=>{const d=await Design.findOne({designCode:code.parse(req.params.code)});if(d){await model.deleteOne({userId:res.locals.user.id,designId:d.id});if(kind==='likes')await Design.updateOne({_id:d.id},{$set:{likeCount:await Like.countDocuments({designId:d.id})}})}return res.sendStatus(204)}));return router
}
