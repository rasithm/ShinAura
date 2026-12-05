import mongoose from 'mongoose';
import {z} from 'zod';
import {connectDb} from '../lib/db.js';
import {seed} from './data.js';
try{
 const parsed=z.object({ADMIN_SEED_EMAIL:z.string().email(),ADMIN_SEED_PASSWORD:z.string().min(8)}).safeParse(process.env);
 if(!parsed.success||!await connectDb())throw new Error();
 await seed({email:parsed.data.ADMIN_SEED_EMAIL,password:parsed.data.ADMIN_SEED_PASSWORD});console.info('Studio seed complete');
}catch{console.error('Studio seed failed');process.exitCode=1}finally{await mongoose.disconnect()}

