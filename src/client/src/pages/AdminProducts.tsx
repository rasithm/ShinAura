import {useState,type FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {api} from '../lib/api';
import {send} from '../lib/account';
import {useCatalogue} from '../lib/catalogue';
import {Button,Input,Select} from '../components/ui';

interface Product{_id:string;name:string;designCode:string;primaryImage:string;category:string;metal:string;stone:string;stockStatus:string;visibility:string;orderCount:number;likeCount:number;updatedAt:string}
const actions=['Show','Hide','In stock','Out of stock','Delete'] as const;
type Action=typeof actions[number];
export default function AdminProducts(){
 const [query,setQuery]=useState(''),[page,setPage]=useState(1),[selected,select]=useState<string[]>([]),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
 const {data,error,retry}=useCatalogue<{items:Product[];total:number}>('admin/products?'+query+'&page='+page);
 function filter(e:FormEvent<HTMLFormElement>){e.preventDefault();const params=new URLSearchParams();new FormData(e.currentTarget).forEach((v,k)=>{if(v)params.set(k,String(v))});setQuery(params.toString());setPage(1);select([])}
 async function apply(ids:string[],action:Action){
 if(!ids.length||busy)return;
 if(action==='Delete'&&!window.confirm('Delete '+ids.length+' selected design(s) and their images?'))return;
 setBusy(true);setMessage('');const pending=[...ids];
 try{for(const id of ids){const path='admin/products/'+id;
 if(action==='Delete')await api(path,{method:'DELETE'});
 else if(action==='Show'||action==='Hide')await send(path+'/visibility',{visibility:action==='Show'?'visible':'invisible'},'PATCH');
 else await send(path+'/stock',{stockStatus:action==='In stock'?'in':'out'},'PATCH');
 pending.shift();
 }setMessage('Changes saved.')}catch{setMessage('Unable to finish. Retry the remaining selection.')}finally{select(pending);setBusy(false);retry()}
 }
 function move(n:number){setPage(n);select([])}
 return <><h1 className="mb-5 text-4xl">Products</h1><form onSubmit={filter} className="grid gap-3 sm:grid-cols-3"><label>Search designs<Input name="search" type="search"/></label>{[['Category','category','gold','diamond','polki','gemstone','silver'],['Stock','stock','in','out'],['Visibility','visibility','visible','invisible','draft'],['Sort by','sort','updated','name','enquiries','likes']].map(([label,key,...options])=><label key={key}>{label}<Select name={key}>{key!=='sort'&&<option value="">All</option>}{options.map(o=><option key={o}>{o}</option>)}</Select></label>)}{['metal','stone','occasion','gender','productType'].map(k=><label key={k} className="capitalize">{k==='productType'?'Product type':k}<Input name={k}/></label>)}<label>Updated from<Input type="date" name="from"/></label><label>Updated to<Input type="date" name="to"/></label><Button type="submit">Apply filters</Button></form>
 <div className="my-5 flex flex-wrap gap-3">{actions.map(a=><button className="text-link disabled:opacity-50" disabled={busy||!selected.length} onClick={()=>apply(selected,a)} key={a}>{a} selected</button>)}</div><p role="status">{message}</p>
 {error?<p role="alert">Unable to load products. <button onClick={retry}>Retry</button></p>:!data?<p>Loading products…</p>:!data.items.length?<p>No designs match these filters.</p>:<><div className="overflow-x-auto"><table className="w-full text-left text-sm"><caption className="sr-only">Studio designs</caption><thead><tr>{['Select','Design','Details','Stock','Visibility','Likes','Enquiries','Updated','Actions'].map(h=><th className="p-2" key={h}>{h}</th>)}</tr></thead><tbody>{data.items.map(p=><tr key={p._id} className="border-t border-border"><td><input type="checkbox" aria-label={'Select '+p.name} checked={selected.includes(p._id)} onChange={e=>select(e.target.checked?[...selected,p._id]:selected.filter(id=>id!==p._id))}/></td><td><img src={p.primaryImage} alt="" className="h-16 w-16 rounded-card object-cover"/><Link className="text-link" to={'/admin/designs/'+p._id+'/edit'}>{p.name}</Link><p>{p.designCode}</p></td><td>{[p.category,p.metal,p.stone].filter(Boolean).join(' · ')}</td><td><button disabled={busy} onClick={()=>apply([p._id],p.stockStatus==='in'?'Out of stock':'In stock')}>{p.stockStatus==='in'?'In stock':'Out of stock'}</button></td><td><button disabled={busy} onClick={()=>apply([p._id],p.visibility==='visible'?'Hide':'Show')}>{p.visibility}</button></td><td>{p.likeCount}</td><td>{p.orderCount}</td><td>{new Date(p.updatedAt).toLocaleDateString('en-IN')}</td><td><button disabled={busy} onClick={()=>apply([p._id],'Delete')}>Delete</button></td></tr>)}</tbody></table></div><div className="my-4 flex gap-4"><button disabled={page===1} onClick={()=>move(page-1)}>Previous</button><span>Page {page}</span><button disabled={page*20>=data.total} onClick={()=>move(page+1)}>Next</button></div></>}</>;
}
