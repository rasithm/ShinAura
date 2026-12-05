import {useEffect,useState} from 'react';
import {api} from './api';
export interface Design {designCode:string;name:string;category:string;primaryImage:string;hoverImage?:string;metal:string;stone:string;productType:string;stockStatus:'in'|'out';orderCount?:number;description?:string;careNotes?:string;gallery?:string[];occasion?:string;gender?:string;customisable?:boolean}
export interface Listing {items:Design[];total:number;page:number;limit:number;showOrderCount:boolean}
export function useCatalogue<T>(path:string){
 const [result,setResult]=useState<{path:string;data?:T;error?:string}>({path:''}),[attempt,setAttempt]=useState(0);
 useEffect(()=>{const c=new AbortController();setResult({path});api<T>(path,{signal:c.signal}).then(data=>{if(!c.signal.aborted)setResult({path,data})}).catch(e=>{if(!c.signal.aborted)setResult({path,error:e.message})});return()=>c.abort()},[path,attempt]);
 return {...(result.path===path?result:{}),retry:()=>setAttempt(n=>n+1)};
}
