import nodemailer from 'nodemailer';
import {env,smtpTransportOptions} from '../config/env.js';
const transport=nodemailer.createTransport(smtpTransportOptions);
export async function deliverEmail(email:string,code:string){await transport.sendMail({from:env.SMTP_FROM,to:email,subject:'Your ShinAura verification code',text:'Your code is '+code+'. It expires in ten minutes.'})}
export interface PhoneAdapter{send(phone:string,code:string):Promise<void>}
const developmentPhone:PhoneAdapter={async send(_phone,code){if(env.NODE_ENV!=='development')throw new Error('Phone verification unavailable');console.info('[development phone verification]',code)}};
export const deliverPhone=(phone:string,code:string)=>developmentPhone.send(phone,code);
