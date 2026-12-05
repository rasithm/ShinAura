import mongoose from 'mongoose';
import {randomUUID} from 'node:crypto';
export const testPrefix='case_'+randomUUID().replaceAll('-','')+'_';
mongoose.pluralize(name=>testPrefix+name.toLowerCase());
