import mongoose from 'mongoose';
import {readFileSync} from 'node:fs';
import {parseEnv} from 'node:util';
import {requireTestDatabase} from './guard';
import {testPrefix} from './isolation';
export async function openTestDatabase(){
 const {MONGODB_URI}=parseEnv(readFileSync('../../.env','utf8'));
 await mongoose.connect(MONGODB_URI,{dbName:'shinaura_test',autoCreate:false,autoIndex:false,serverSelectionTimeoutMS:10000});
 requireTestDatabase(mongoose.connection.name);
 for(const model of Object.values(mongoose.models)){
 const name=model.collection.name;
 if(!name.startsWith(testPrefix))throw Error('Unsafe test collection');
 if(await mongoose.connection.db!.listCollections({name},{nameOnly:true}).hasNext())throw Error('Test collection already exists');
 }
}
export async function clearTestData(){
 requireTestDatabase(mongoose.connection.name);
 for(const model of Object.values(mongoose.models)){
 const name=model.collection.name;
 if(!name.startsWith(testPrefix))throw Error('Unsafe test collection');
 if(await mongoose.connection.db!.listCollections({name},{nameOnly:true}).hasNext())await model.deleteMany({});
 }
}
export async function closeTestDatabase(){await mongoose.disconnect()}

