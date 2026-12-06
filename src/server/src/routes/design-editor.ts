import {Router,type RequestHandler} from 'express';
import multer from 'multer';
import {z} from 'zod';
import {AuditLog,Design,categories} from '../models.js';
import {sniff,uploadDesignImage,removeDesignImage} from '../lib/media.js';
import {handler} from './auth.js';

export const editor=Router();
const objectId=z.string().regex(/^[a-f0-9]{24}$/i);
const text=z.string().trim().max(160);
const toggle=z.enum(['true','false']).transform(v=>v==='true');
const fields=z.object({designCode:z.string().trim().regex(/^[A-Za-z0-9_-]{1,60}$/),name:text.min(1),category:z.enum(categories),metal:text.optional(),stone:text.optional(),occasion:text.optional(),gender:text.optional(),productType:text.optional(),description:z.string().trim().max(4000).optional(),careNotes:z.string().trim().max(2000).optional(),customisable:toggle.optional(),visibility:z.enum(['visible','invisible','draft']).optional(),stockStatus:z.enum(['in','out']).optional()}).strict();
const editFields=fields.partial().extend({version:z.coerce.number().int().nonnegative(),removeHover:toggle.optional(),removeGallery:z.string().max(30).regex(/^\[(?:[0-5](?:,[0-5])*)?\]$/).transform(s=>JSON.parse(s) as number[]).optional()});
const parser=multer({storage:multer.memoryStorage(),limits:{fileSize:5*1024*1024,files:8,fields:18,fieldSize:16384,parts:27}}).fields([{name:'primary',maxCount:1},{name:'hover',maxCount:1},{name:'gallery',maxCount:6}]);
const multipart:RequestHandler=(req,res,next)=>{
 if(!req.is('multipart/form-data')){res.sendStatus(415);return}
 parser(req,res,e=>{if(e)res.status(e.code==='LIMIT_FILE_SIZE'?413:400).json({error:{message:'Check image sizes and counts'}});else next()});
};
editor.get('/:id',handler(async(req,res)=>{
 const design=await Design.findOne({_id:objectId.parse(req.params.id),deletedAt:null}).select('-cloudinaryIds -pendingMedia');
 return design?res.json(design):res.sendStatus(404);
}));
const save=handler(async(req,res)=>{
 const editing=req.method==='PATCH';
 const existing=editing?await Design.findOne({_id:objectId.parse(req.params.id),deletedAt:null}):null;
 if(editing&&!existing)return res.sendStatus(404);
 const {version,removeHover,removeGallery=[],...values}=editing?editFields.parse(req.body):{...fields.parse(req.body),version:undefined,removeHover:false,removeGallery:[]};
 if(existing&&existing.__v!==version)return res.sendStatus(409);
 const files=req.files as Record<string,Express.Multer.File[]>;
 if(!existing&&!files.primary)return res.status(400).json({error:{message:'A primary image is required'}});
 const gallery=(existing?.gallery??[]).filter((_,i)=>!removeGallery.includes(i));
 if(gallery.length+(files.gallery?.length??0)>6)return res.status(400).json({error:{message:'Choose up to six gallery images'}});
 const mime={jpg:'image/jpeg',png:'image/png',webp:'image/webp'};
 for(const f of Object.values(files).flat()){const format=sniff(f.buffer);if(!format||format==='pdf'||mime[format]!==f.mimetype)return res.sendStatus(415)}
 const uploaded:{id:string;url:string}[]=[];
 const upload=async(f:Express.Multer.File)=>{const asset=await uploadDesignImage(f.buffer);uploaded.push(asset);return asset.url};
 let saved;
 try{
 const primaryImage=files.primary?await upload(files.primary[0]):existing?.primaryImage;
 const hoverImage=files.hover?await upload(files.hover[0]):removeHover?'':existing?.hoverImage;
 for(const f of files.gallery??[])gallery.push(await upload(f));
 const remaining=[primaryImage,hoverImage,...gallery].filter(Boolean) as string[];
 const obsolete=(existing?.cloudinaryIds??[]).filter(id=>!remaining.some(url=>url.includes('/'+id+'.')));
 const cloudinaryIds=[...(existing?.cloudinaryIds??[]).filter(id=>!obsolete.includes(id)),...uploaded.map(a=>a.id)];
 const update={...values,primaryImage,hoverImage,gallery,cloudinaryIds};
 const session=await Design.startSession();
 try{saved=await session.withTransaction(async()=>{
 const doc=existing?await Design.findOneAndUpdate({_id:existing.id,deletedAt:null,__v:version},{$set:update,$inc:{__v:1},$addToSet:{pendingMedia:{$each:obsolete}}},{new:true,runValidators:true,session}):(await Design.create([update],{session}))[0];
 if(!doc)return null;
 await AuditLog.create([{actorId:res.locals.user.id,operation:editing?'design.edit':'design.create',targetType:'Design',targetId:doc.id}],{session});
 return doc;
 })}finally{await session.endSession()}
 }catch(error){await Promise.allSettled(uploaded.map(asset=>removeDesignImage(asset.id)));throw error}
 if(!saved){await Promise.allSettled(uploaded.map(asset=>removeDesignImage(asset.id)));return res.sendStatus(409)}
 for(const id of saved.pendingMedia){await removeDesignImage(id);await Design.updateOne({_id:saved.id},{$pull:{pendingMedia:id}})}
 return res.status(editing?200:201).json({_id:saved.id,__v:saved.__v});
});
editor.post('/',multipart,save);
editor.patch('/:id',multipart,save);
