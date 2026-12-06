import {admin} from './routes/admin.js';
import {enquiries} from './routes/enquiries.js';
import {custom} from './routes/custom.js';
import {listRouter} from './routes/lists.js';
import multer from 'multer';
import {profile} from './routes/profile.js';
import {auth} from './routes/auth.js';
import {catalogue} from './routes/catalogue.js';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import {env} from './config/env.js';
import {healthRouter} from './routes/health.js';
import {log} from './lib/log.js';
export const app=express();
app.disable('x-powered-by');
app.use(helmet({contentSecurityPolicy:{directives:{scriptSrc:["'self'"],imgSrc:["'self'",'https://res.cloudinary.com'],fontSrc:["'self'",'https://fonts.gstatic.com'],styleSrc:["'self'",'https://fonts.googleapis.com']}}}));
app.use(cors({origin:env.CLIENT_ORIGIN,credentials:true}));
app.use(cookieParser());
app.use((req,res,next)=>{
 if(['POST','PATCH','PUT','DELETE'].includes(req.method)&&(req.get('Origin')!==env.CLIENT_ORIGIN||req.get('X-Requested-With')!=='ShinAura')){
 res.status(403).json({error:{code:'FORBIDDEN',message:'Invalid request origin'}});return;}next();
});
app.use(express.json({limit:'100kb'}));
function unsafe(value:unknown):boolean{return !!value&&typeof value==='object'&&Object.entries(value).some(([k,v])=>k.startsWith('$')||k.includes('.')||unsafe(v))}
app.use((req,res,next)=>{if(unsafe(req.body)||unsafe(req.query)){res.status(400).json({error:{code:'VALIDATION',message:'Invalid input'}});return}next()});
app.use('/api/v1/likes',listRouter('likes'));app.use('/api/v1/card',listRouter('card'));
app.use('/api/v1/enquiries',enquiries);
app.use('/api/v1/admin',admin);
app.use('/api/v1/custom-requests',custom);
app.use('/api/v1/auth',auth);
app.use('/api/v1/profile',profile);
app.use('/api/v1',healthRouter,catalogue);
app.get('/api/v1/config',(_req,res)=>res.json({ownerWhatsAppNumber:env.OWNER_WHATSAPP_NUMBER,publicPhoneDisplay:env.PUBLIC_PHONE_DISPLAY,instagramHandle:env.INSTAGRAM_HANDLE}));
app.use((_req,res)=>{res.status(404).json({error:{code:'NOT_FOUND',message:'Route not found'}})});
app.use((err:unknown,_req:express.Request,res:express.Response,_next:express.NextFunction)=>{
 if(err instanceof multer.MulterError){res.status(400).json({error:{code:'VALIDATION',message:'Choose one supported file up to 5 MB'}});return}
 if(err instanceof SyntaxError){res.status(400).json({error:{code:'VALIDATION',message:'Invalid JSON'}});return}
 log.error({code:'HTTP_INTERNAL',operation:'handleRequest',status:500});res.status(500).json({error:{code:'INTERNAL',message:'Something went wrong'}});
});
