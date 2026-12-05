import bcrypt from 'bcryptjs';
import {Design,User,Settings,LandingContent} from '../models.js';
const pieces=['Ring','Necklace','Earrings','Bangle','Pendant'];
const names=['Petal','Collar','Dewdrop','Sculpted','Solitaire','Lotus'];
const catalogue=[
 ['gold','G',6,'Gold','Ruby'],['diamond','D',5,'White gold','Diamond'],['polki','P',4,'Gold','Polki'],['gemstone','J',4,'Gold','Emerald'],['silver','S',5,'Silver','None'],
] as const;
export async function seed(credentials:{email:string;password:string}){
 const email=credentials.email.trim().toLowerCase();const existing=await User.findOne({email});
 if(existing&&existing.role!=='admin')throw new Error('Seed email belongs to a customer');
 if(!existing)await User.updateOne({email},{$setOnInsert:{email,fullName:'Studio admin',passwordHash:await bcrypt.hash(credentials.password,12),role:'admin',emailVerified:true}},{upsert:true});
 const base='/images/demo/';
 const features=['SA-G-001','SA-G-002','SA-D-001','SA-G-003','SA-P-001','SA-D-002'];
 const featuredImages=['01-ring','02-necklace','03-earrings','04-bangle','05-bridal','06-pendant'];
 const featuredNames=['Petal ring','Collar necklace','Drop earrings','Sculpted bangle','Bridal necklace','Solitaire pendant'];
 for(const [category,prefix,count,metal,stone] of catalogue){
  for(let i=0;i<count;i++){
   const designCode='SA-'+prefix+'-'+String(i+1).padStart(3,'0'), featured=features.indexOf(designCode);
   const group=category==='polki'||category==='gemstone'?'gold':category;
   const primary=featured>=0?base+'carousel/carousel-'+featuredImages[featured]+'.webp':base+'products/'+group+'/'+group+'-demo-01.webp';
   const secondary=base+'products/'+group+'/'+group+'-demo-02.webp';
   const name=featured>=0?featuredNames[featured]:names[i]+' '+category+' '+pieces[i%5].toLowerCase();
   const productType=featured>=0?['Ring','Necklace','Earrings','Bangle','Necklace','Pendant'][featured]:pieces[i%5];
   await Design.updateOne({designCode},{$setOnInsert:{designCode,name,category,metal,stone,productType,occasion:['Everyday','Bridal','Celebration'][i%3],gender:'Women',description:'A '+category+' design with a balanced silhouette and carefully considered detailing. Explore a personal variation with the studio.',careNotes:'Store separately in a soft pouch. Keep away from perfume and moisture.',primaryImage:primary,hoverImage:secondary,gallery:[primary,secondary],visibility:'visible',stockStatus:i===count-1?'out':'in'}},{upsert:true});
  }
 }
 await Settings.updateOne({key:'studio'},{$setOnInsert:{key:'studio',showOrderCount:false}},{upsert:true});
 await LandingContent.updateOne({key:'home'},{$setOnInsert:{key:'home',featuredCodes:features,heroImages:['01-bridal-gold','02-diamond','03-gold-collection'].map(n=>base+'hero/hero-'+n+'.webp')}},{upsert:true});
}
