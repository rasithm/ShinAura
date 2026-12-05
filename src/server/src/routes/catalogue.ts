import {Router,type Request,type Response,type RequestHandler} from 'express';
import {z} from 'zod';
import {Design,Settings,LandingContent,categories} from '../models.js';
export const catalogue=Router();
const visible={visibility:'visible',deletedAt:null};
const code=z.string().max(64).regex(/^[a-z0-9-]+$/i);
const text=z.string().trim().min(1).max(80);
const query=z.object({category:z.enum(categories).optional(),metal:text.optional(),stone:text.optional(),occasion:text.optional(),gender:text.optional(),productType:text.optional(),stockStatus:z.enum(['in','out']).optional(),q:text.optional(),sort:z.enum(['newest','name','likes','enquiries']).default('newest'),page:z.coerce.number().int().min(1).max(10000).default(1),limit:z.coerce.number().int().min(1).max(48).default(12)}).strict();
const card='-_id designCode name category primaryImage hoverImage metal stone stockStatus likeCount productType';
const escape=(s:string)=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function route(fn:(req:Request,res:Response)=>Promise<void>):RequestHandler{return(req,res,next)=>{fn(req,res).catch(e=>{if(e instanceof z.ZodError)res.status(400).json({error:{code:'VALIDATION',message:'Invalid query'}});else next(e)})}}
function missing(res:Response){res.status(404).json({error:{code:'NOT_FOUND',message:'Design unavailable'}})}
async function showCounts(){return !!(await Settings.findOne({key:'studio'}).select('showOrderCount').lean())?.showOrderCount}
catalogue.get('/designs',route(async(req,res)=>{
 const {page,limit,sort,q,...filters}=query.parse(req.query);
 const fields=Object.fromEntries(Object.entries(filters).map(([k,v])=>[k,new RegExp('^'+escape(v)+'$','i')]));
 const match={...visible,...fields,...(q?{$or:['name','designCode','category','productType','metal','stone'].map(k=>({[k]:new RegExp(escape(q),'i')}))}:{})};
 const counts=await showCounts(),key=sort==='name'?'name':sort==='likes'?'likeCount':sort==='enquiries'&&counts?'orderCount':'createdAt';
 const [items,total]=await Promise.all([Design.find(match).select(card+(counts?' orderCount':'')).sort({[key]:sort==='name'?1:-1,designCode:1}).skip((page-1)*limit).limit(limit).lean(),Design.countDocuments(match)]);
 res.json({items,total,page,limit,showOrderCount:counts});
}));
catalogue.get('/designs/:code',route(async(req,res)=>{
 const counts=await showCounts();const design=await Design.findOne({...visible,designCode:code.parse(req.params.code)}).select(card+' description careNotes gallery customisable gender occasion'+(counts?' orderCount':'')).lean();
 if(!design){missing(res);return}res.json(design);
}));
catalogue.get('/designs/:code/similar',route(async(req,res)=>{
 const current=await Design.findOne({...visible,designCode:code.parse(req.params.code)}).lean();if(!current){missing(res);return}
 res.json({items:await Design.find({...visible,category:current.category,stockStatus:'in',_id:{$ne:current._id}}).select(card).sort({designCode:1}).limit(8).lean()});
}));
catalogue.get('/search',route(async(req,res)=>{
 const {q}=z.object({q:text}).strict().parse(req.query);const pattern=new RegExp(escape(q),'i'),matches=categories.filter(c=>pattern.test(c));
 res.json({categories:matches,designs:await Design.find({...visible,$or:[{name:pattern},{designCode:pattern},{category:pattern}]}).select(card).limit(8-matches.length).lean()});
}));
catalogue.get('/landing',route(async(_req,res)=>{
 const content=await LandingContent.findOne({key:'home'}).lean();const codes=content?.featuredCodes??[];
 const found=await Design.find({...visible,designCode:{$in:codes}}).select(card).lean();
 res.json({heroImages:content?.heroImages??[],videoCaption:content?.videoCaption??'',items:codes.flatMap(c=>found.filter(d=>d.designCode===c))});
}));
