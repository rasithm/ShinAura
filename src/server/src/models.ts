import {Schema,model} from 'mongoose';
const ref=(name:string)=>({type:Schema.Types.ObjectId,ref:name,required:true});
const options={timestamps:true} as const;
export const categories=['gold','diamond','polki','gemstone','silver'] as const;
export const User=model('User',new Schema({
 email:{type:String,required:true,lowercase:true,trim:true,unique:true},fullName:{type:String,required:true},phone:{type:String,unique:true,sparse:true},
 passwordHash:{type:String,required:true,select:false},emailVerified:{type:Boolean,default:false},phoneVerified:{type:Boolean,default:false},
 address:String,pincode:String,aadhaar:{format:String,cloudinaryPublicId:String,uploadedAt:Date,maskedLast4:String},loginEnabled:{type:Boolean,default:true},
 role:{type:String,enum:['customer','admin'],default:'customer'},lastLoginAt:Date
},options));
const expiring={type:Date,required:true,expires:0};
export const Session=model('Session',new Schema({userId:{...ref('User'),index:true},tokenHash:{type:String,unique:true,required:true,select:false},expiresAt:expiring,revokedAt:Date},options));
export const Otp=model('Otp',new Schema({challengeKey:{type:String,unique:true,required:true},codeHash:{type:String,required:true,select:false},attempts:{type:Number,default:0},expiresAt:expiring},options));
const designSchema=new Schema({
 designCode:{type:String,required:true,unique:true},name:{type:String,required:true},category:{type:String,enum:categories,required:true},
 metal:String,stone:String,occasion:String,gender:String,productType:String,description:String,careNotes:String,customisable:{type:Boolean,default:true},
 stockStatus:{type:String,enum:['in','out'],default:'in'},visibility:{type:String,enum:['visible','invisible','draft'],default:'draft'},deletedAt:{type:Date,default:null},
 primaryImage:{type:String,required:true},hoverImage:String,gallery:{type:[String],validate:(v:string[])=>v.length<=6},cloudinaryIds:[String],pendingMedia:[String],
 likeCount:{type:Number,default:0},orderCount:{type:Number,default:0}
},options);
designSchema.index({visibility:1,deletedAt:1,category:1,createdAt:-1});
export const Design=model('Design',designSchema);
function listSchema(){const schema=new Schema({userId:ref('User'),designId:ref('Design')},options);schema.index({userId:1,designId:1},{unique:true});return schema}
export const Like=model('Like',listSchema());
export const CardItem=model('CardItem',listSchema());
const enquirySchema=new Schema({userId:ref('User'),designId:ref('Design'),designCode:String},options);
enquirySchema.index({designId:1,userId:1});export const Enquiry=model('Enquiry',enquirySchema);
export const CustomRequest=model('CustomRequest',new Schema({userId:ref('User'),fullName:String,email:String,phone:String,productType:String,metal:String,occasion:String,desiredGrams:Number,description:String,targetDate:Date,budgetNote:String,priority:{type:String,enum:['High','Normal','Low'],default:'Normal'},status:{type:String,default:'new'}},options));
export const Settings=model('Settings',new Schema({key:{type:String,unique:true},showOrderCount:{type:Boolean,default:false},orderCountSource:{type:String,default:'uniqueUsers'},highPriorityGrams:Number},options));
export const LandingContent=model('LandingContent',new Schema({key:{type:String,unique:true},featuredCodes:[String],heroImages:[String],videoCaption:String},options));
export const AuditLog=model('AuditLog',new Schema({actorId:ref('User'),operation:{type:String,required:true},targetId:String,targetType:String},options));

