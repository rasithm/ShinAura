import {app} from './app.js';
import {env} from './config/env.js';
import {connectDb} from './lib/db.js';
import {log} from './lib/log.js';
async function start(){
 await connectDb().catch(()=>log.error({code:'DB_CONNECT_FAILED',operation:'connectDb'}));
 app.listen(env.PORT,()=>log.info({code:'API_LISTENING',operation:'start'}));
}
void start();
