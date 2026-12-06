import {v2 as cloud} from 'cloudinary';
import {randomUUID} from 'node:crypto';
cloud.config({cloud_name:process.env.CLOUDINARY_CLOUD_NAME,api_key:process.env.CLOUDINARY_API_KEY,api_secret:process.env.CLOUDINARY_API_SECRET,secure:true});
export function sniff(b:Buffer){if(b.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')))return 'png';if(b[0]===255&&b[1]===216&&b[2]===255)return 'jpg';if(b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP')return 'webp';if(b.toString('ascii',0,5)==='%PDF-')return 'pdf';return null}
export async function uploadIdentity(bytes:Buffer){
 const format=sniff(bytes);if(!format)throw Error('Unsupported file');
 return new Promise<{publicId:string;format:string}>((resolve,reject)=>cloud.uploader.upload_stream({public_id:'shinaura/private/'+randomUUID(),type:'authenticated',resource_type:'image',overwrite:false,format},(err,r)=>{if(err||!r)reject(Error('Upload unavailable'));else resolve({publicId:r.public_id,format:r.format})}).end(bytes))
}
export async function removeIdentity(id:string){await cloud.uploader.destroy(id,{type:'authenticated',resource_type:'image',invalidate:true})}
export function signedIdentity(id:string,format:string){return cloud.utils.private_download_url(id,format,{type:'authenticated',resource_type:'image',expires_at:Math.floor(Date.now()/1000)+300})}

export async function removeDesignImage(id:string){
 if(!id.startsWith('shinaura/designs/'))throw Error('Unrecognised design asset');
 const result=await cloud.uploader.destroy(id,{resource_type:'image',invalidate:true});
 if(!['ok','not found'].includes(result.result))throw Error('Image removal unavailable');
}

export function uploadDesignImage(bytes:Buffer){
 return new Promise<{id:string;url:string}>((resolve,reject)=>{
 cloud.uploader.upload_stream({public_id:'shinaura/designs/'+randomUUID(),resource_type:'image',overwrite:false,format:'webp',transformation:[{width:1200,height:1500,crop:'limit'}]},(error,result)=>{
 if(error||!result)reject(Error('Design image upload unavailable'));
 else resolve({id:result.public_id,url:result.secure_url});
 }).end(bytes);
 });
}
