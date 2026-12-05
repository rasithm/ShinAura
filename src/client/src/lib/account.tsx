import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {api} from './api';
export interface Account {id:string;fullName:string;email:string;phone:string;emailVerified:boolean;phoneVerified:boolean;address?:string;pincode?:string;role:string;missingFields:string[];profileComplete:boolean}
export function localPath(raw:string|null){return raw?.startsWith('/')&&!raw.startsWith('//')&&!raw.includes('\\')&&!Array.from(raw).some(c=>c.charCodeAt(0)<32)?raw:'/'}
export function send<T>(path:string,body:unknown,method='POST'){return api<T>(path,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})}
const Context=createContext<{user:Account|null;loading:boolean;accept:(u:Account|null)=>void}>({user:null,loading:true,accept:()=>{}});
export const useAccount=()=>useContext(Context);
export function AccountProvider({children}:{children:ReactNode}){
 const [user,set]=useState<Account|null>(null),[loading,busy]=useState(true);
 function accept(u:Account|null){set(u);if(u)localStorage.setItem('studio.session','1');else localStorage.removeItem('studio.session')}
 useEffect(()=>{let active=true;async function sync(){if(!localStorage.getItem('studio.session')){if(active){set(null);busy(false)}return}
 try{const u=await api<Account>('auth/me');if(active)set(u)}catch{if(active)set(null)}finally{if(active)busy(false)}}
 void sync();window.addEventListener('storage',sync);return()=>{active=false;window.removeEventListener('storage',sync)}},[]);
 return <Context.Provider value={{user,loading,accept}}>{children}</Context.Provider>
}
