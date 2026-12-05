import {useState} from 'react';import {Link,useLocation} from 'react-router-dom';import {ArrowRight} from 'lucide-react';import {useAccount,send} from '../lib/account';
export default function Buy({codes,all=false}:{codes:string[];all?:boolean}){
 const {user,loading}=useAccount(),loc=useLocation(),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[fallback,setFallback]=useState('');
 const back=encodeURIComponent(loc.pathname+loc.search),className='btn-primary gap-2';
 if(loading)return <button className={className} disabled>Loading…</button>;
 if(!user)return <Link className={className} to={'/signin?returnTo='+back}>Sign in to buy <ArrowRight size={16}/></Link>;
 if(!user.profileComplete)return <Link className={className} to={'/profile?returnTo='+back}>Complete profile to buy</Link>;
 async function buy(){if(busy)return;setBusy(true);setMessage('');setFallback('');const tab=window.open('about:blank','_blank');if(tab)tab.opener=null;
 try{const {url}=await send<{url:string}>('enquiries/whatsapp',{designCodes:codes});const dest=new URL(url);if(dest.origin!=='https://wa.me')throw Error('Handoff unavailable');if(tab)tab.location.replace(url);else setFallback(url);setMessage(tab?'Enquiry sent to WhatsApp':'Open WhatsApp to continue.')}catch(e){tab?.close();setMessage(e instanceof Error?e.message:'Unable to open WhatsApp')}finally{setBusy(false)}}
 return <div><button className={className} disabled={busy||!codes.length||codes.length>20} onClick={buy}>{busy?'Preparing enquiry…':all?'Buy all':'Buy on WhatsApp'}<ArrowRight size={16}/></button>{codes.length>20&&<p>Select up to 20 designs per message.</p>}{message&&<p role="status">{message}</p>}{fallback&&<a className="text-link" target="_blank" rel="noreferrer" href={fallback}>Open WhatsApp</a>}</div>
}
