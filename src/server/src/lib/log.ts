import pino from 'pino';
export const log=pino({base:undefined,redact:{paths:['password','passwordHash','token','req.headers.authorization','req.headers.cookie','body','err'],remove:true}});
