import {type RequestHandler} from 'express';
import {currentUser} from './session.js';
export const protect:RequestHandler=async(req,res,next)=>{try{const user=await currentUser(req);if(!user){res.status(401).json({error:{code:'UNAUTHENTICATED',message:'Sign in required'}});return}res.locals.user=user;next()}catch(e){next(e)}};
export const adminOnly:RequestHandler=(_req,res,next)=>{if(res.locals.user?.role!=='admin'){res.status(403).json({error:{code:'FORBIDDEN',message:'Admin access required'}});return}next()};
