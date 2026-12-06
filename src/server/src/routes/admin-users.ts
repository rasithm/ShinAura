import {Router} from 'express';
import {z} from 'zod';
import {User,Session,Like,CardItem,Enquiry,AuditLog} from '../models.js';
import {publicUser,type StudioUser} from '../lib/session.js';
import {signedIdentity} from '../lib/media.js';
import {handler} from './auth.js';

export const adminUsers=Router();
const idSchema=z.string().regex(/^[0-9a-f]{24}$/i);
const date=z.string().date();
const filters=z.object({search:z.string().trim().max(120).optional(),status:z.enum(['complete','incomplete']).optional(),loginStatus:z.enum(['enabled','disabled']).optional(),aadhaar:z.enum(['uploaded','none']).optional(),from:date.optional(),to:date.optional(),page:z.coerce.number().int().min(1).max(100000).default(1),format:z.literal('csv').optional()}).strict();
const filled={$type:'string',$ne:''};
function summary(user:StudioUser){
 return {...publicUser(user),loginEnabled:user.loginEnabled,createdAt:user.createdAt,lastLoginAt:user.lastLoginAt,hasAadhaar:Boolean(user.aadhaar?.cloudinaryPublicId)};
}
function csvCell(value:unknown){
 let s=String(value??'');if(/^[\s]*[=+@-]|^[\t\r\n]/.test(s))s="'"+s;
 return '"'+s.replaceAll('"','""')+'"';
}
adminUsers.get('/',handler(async(req,res)=>{
 const p=filters.parse(req.query);
 const filter:Record<string,unknown>={role:'customer'};
 if(p.search){
 const escaped=Array.from(p.search,c=>'\\^$.*+?()[]{}|'.includes(c)?'\\'+c:c).join('');
 filter.$or=['fullName','email','phone'].map(k=>({[k]:{$regex:escaped,$options:'i'}}));
 }
 const complete={emailVerified:true,phoneVerified:true,address:filled,pincode:filled,fullName:filled};
 if(p.status==='complete')Object.assign(filter,complete);
 if(p.status==='incomplete')filter.$nor=[complete];
 if(p.loginStatus)filter.loginEnabled=p.loginStatus==='enabled';
 if(p.aadhaar)filter['aadhaar.cloudinaryPublicId']=p.aadhaar==='uploaded'?filled:{$in:[null,'']};
 if(p.from||p.to)filter.createdAt={...(p.from?{$gte:new Date(p.from)}:{}),...(p.to?{$lt:new Date(Date.parse(p.to)+86400000)}:{})};
 const query=User.find(filter).sort({createdAt:-1,_id:-1});
 if(p.format==='csv'){
 await AuditLog.create({actorId:res.locals.user.id,operation:'users.export',targetType:'User'});
 res.attachment('studio-customers.csv').type('text/csv');
 res.write('Name,Email,Phone,Pincode,Profile,Login\r\n');
 for await(const u of query.cursor()){if(res.destroyed)break;res.write([u.fullName,u.email,u.phone,u.pincode,publicUser(u).profileComplete?'Complete':'Incomplete',u.loginEnabled?'Enabled':'Disabled'].map(csvCell).join(',')+'\r\n')}
 return res.end();
 }
 const [users,total]=await Promise.all([query.skip((p.page-1)*20).limit(20),User.countDocuments(filter)]);
 const counts=await Enquiry.aggregate([{$match:{userId:{$in:users.map(u=>u._id)}}},{$group:{_id:'$userId',count:{$sum:1}}}]);
 const byId=new Map(counts.map(x=>[String(x._id),x.count]));
 return res.json({items:users.map(u=>({...summary(u),enquiries:byId.get(u.id)??0})),total});
}));
adminUsers.get('/:id',handler(async(req,res)=>{
 const user=await User.findOne({_id:idSchema.parse(req.params.id),role:'customer'});
 if(!user)return res.sendStatus(404);
 await AuditLog.create({actorId:res.locals.user.id,operation:'user.view',targetType:'User',targetId:user.id});
 const [likes,card,enquiries]=await Promise.all([Like.countDocuments({userId:user.id}),CardItem.find({userId:user.id}).select('designId'),Enquiry.find({userId:user.id}).sort({createdAt:-1}).select('designId createdAt')]);
 return res.json({user:summary(user),maskedLast4:user.aadhaar?.maskedLast4,likes,card,enquiries});
}));
adminUsers.get('/:id/aadhaar',handler(async(req,res)=>{
 const user=await User.findOne({_id:idSchema.parse(req.params.id),role:'customer'});
 const doc=user?.aadhaar;
 if(!user||!doc?.cloudinaryPublicId||!doc.format)return res.sendStatus(404);
 await AuditLog.create({actorId:res.locals.user.id,operation:'aadhaar.view',targetType:'User',targetId:user.id});
 return res.set('Cache-Control','no-store').json({url:signedIdentity(doc.cloudinaryPublicId,doc.format)});
}));
adminUsers.patch('/:id/login',handler(async(req,res)=>{
 const id=idSchema.parse(req.params.id),{enabled}=z.object({enabled:z.boolean()}).strict().parse(req.body);
 const session=await User.startSession();
 try{const found=await session.withTransaction(async()=>{
 const user=await User.findOneAndUpdate({_id:id,role:'customer'},{$set:{loginEnabled:enabled}},{session});
 if(!user)return false;
 if(!enabled)await Session.updateMany({userId:id,revokedAt:null},{$set:{revokedAt:new Date()}},{session});
 await AuditLog.create([{actorId:res.locals.user.id,operation:enabled?'login.enable':'login.disable',targetType:'User',targetId:id}],{session});
 return true;});return res.sendStatus(found?204:404);
 }finally{await session.endSession()}
}));
