import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {useLocation,useNavigate} from 'react-router-dom';
import {api} from './api';
import {send,useAccount} from './account';
import type {Design} from './catalogue';
export type ListKind='likes'|'card';
const blank={likes:[] as Design[],card:[] as Design[]};
const Context=createContext({items:blank,loading:false,error:'',busy:false,toggle:async(_kind:ListKind,_d:Design)=>{},reload:()=>{}});
export const useLists=()=>useContext(Context);
export function ListsProvider({children}:{children:ReactNode}){
 const {user}=useAccount(),navigate=useNavigate(),loc=useLocation(),[items,set]=useState(blank),[loading,setLoading]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[v,version]=useState(0);
 useEffect(()=>{let valid=true;set(blank);setError('');if(!user){setLoading(false);return}setLoading(true);
 Promise.all((['likes','card'] as const).map(k=>api<{items:Design[]}>(k))).then(([likes,card])=>{if(valid)set({likes:likes.items,card:card.items})}).catch(()=>{if(valid)setError('Unable to load saved designs')}).finally(()=>{if(valid)setLoading(false)});return()=>{valid=false}},[user?.id,v,user]);
 async function toggle(kind:ListKind,d:Design){if(!user){navigate('/signin?returnTo='+encodeURIComponent(loc.pathname+loc.search));return}if(busy||loading)return;setBusy(true);setError('');
 const exists=items[kind].some(item=>item.designCode===d.designCode);
 try{if(exists)await api(kind+'/'+encodeURIComponent(d.designCode),{method:'DELETE'});else await send(kind,{designCode:d.designCode});set(old=>({...old,[kind]:exists?old[kind].filter(i=>i.designCode!==d.designCode):[d,...old[kind]]}))}catch{setError('Unable to update saved designs')}finally{setBusy(false)}}
 return <Context.Provider value={{items,loading,error,busy,toggle,reload:()=>version(n=>n+1)}}>{children}</Context.Provider>
}
