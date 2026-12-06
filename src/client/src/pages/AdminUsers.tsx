import {useState,type FormEvent} from 'react';
import {Link,useParams} from 'react-router-dom';
import {useCatalogue} from '../lib/catalogue';
import {api} from '../lib/api';
import {send,type Account} from '../lib/account';
import {Input,Select,Button} from '../components/ui';

interface Row extends Account{loginEnabled:boolean;createdAt:string;lastLoginAt?:string;hasAadhaar:boolean;enquiries:number}
const fmt=(value?:string)=>value?new Date(value).toLocaleDateString('en-IN'):'—';
export function AdminUsers(){
 const [query,setQuery]=useState(''),[page,setPage]=useState(1);
 const {data,error,retry}=useCatalogue<{items:Row[];total:number}>('admin/users?'+query+'&page='+page);
 function filter(e:FormEvent<HTMLFormElement>){e.preventDefault();const params=new URLSearchParams();new FormData(e.currentTarget).forEach((v,k)=>{if(v)params.set(k,String(v))});setPage(1);setQuery(params.toString())}
 return <><h1 className="mb-6 text-4xl">Customers</h1><form className="grid gap-3 sm:grid-cols-3" onSubmit={filter}><label>Search<Input name="search" type="search" placeholder="Name, email or phone"/></label>{[['Profile','status','complete','incomplete'],['Login','loginStatus','enabled','disabled'],['Identity document','aadhaar','uploaded','none']].map(([label,name,...options])=><label key={name}>{label}<Select name={name}><option value="">All</option>{options.map(o=><option key={o}>{o}</option>)}</Select></label>)}<label>From<Input name="from" type="date"/></label><label>To<Input name="to" type="date"/></label><Button type="submit">Apply filters</Button></form><a className="text-link my-4 inline-block" href={'/api/v1/admin/users?'+query+'&format=csv'} download>Export CSV</a>
 {error?<p role="alert">Unable to load customers. <button onClick={retry}>Retry</button></p>:!data?<p role="status">Loading customers…</p>:!data.items.length?<p>No customers match these filters.</p>:<><div className="overflow-x-auto"><table className="w-full text-left text-sm"><caption className="sr-only">Customer records</caption><thead><tr>{['Customer','Contact','Profile','Identity','Login','Joined','Last sign-in','Enquiries'].map(h=><th key={h} className="p-2">{h}</th>)}</tr></thead><tbody>{data.items.map(u=><tr key={u.id} className="border-t border-border"><td className="p-2"><Link className="text-link" to={'/admin/users/'+u.id}>{u.fullName}</Link></td><td>{u.email}<br/>{u.phone}<br/>{u.pincode}</td><td>{u.profileComplete?'Complete':u.missingFields.join(', ')}</td><td>{u.hasAadhaar?'Uploaded':'None'}</td><td>{u.loginEnabled?'Enabled':'Disabled'}</td><td>{fmt(u.createdAt)}</td><td>{fmt(u.lastLoginAt)}</td><td>{u.enquiries}</td></tr>)}</tbody></table></div><div className="my-4 flex gap-3"><button disabled={page===1} onClick={()=>setPage(page-1)}>Previous</button><span>Page {page}</span><button disabled={page*20>=data.total} onClick={()=>setPage(page+1)}>Next</button></div></>}</>;
}
export function AdminUser(){
 const {id}=useParams(),path='admin/users/'+id;
 const {data,error,retry}=useCatalogue<{user:Row;likes:number;card:{designId:string}[];enquiries:{designId:string;createdAt:string}[];maskedLast4?:string}>(path);
 const [busy,setBusy]=useState(false),[message,setMessage]=useState('');
 async function change(enabled:boolean){
 if(!window.confirm((enabled?'Enable':'Disable')+' sign-in for this customer?'))return;
 setBusy(true);setMessage('');try{await send(path+'/login',{enabled},'PATCH');retry()}catch{setMessage('Unable to update login. Please try again.')}finally{setBusy(false)}
 }
 async function view(){try{const {url}=await api<{url:string}>(path+'/aadhaar');window.location.assign(url)}catch{setMessage('The identity document could not be opened.')}}
 if(error)return <p role="alert">Unable to load customer. <button onClick={retry}>Retry</button></p>;
 if(!data)return <p role="status">Loading customer…</p>;
 const u=data.user;
 return <div className="grid gap-4"><Link to="/admin/users" className="text-link">All customers</Link><h1 className="text-4xl">{u.fullName}</h1><p>{u.email} · {u.phone}</p><p>{u.address} {u.pincode}</p><p>{u.profileComplete?'Profile complete':'Missing: '+u.missingFields.join(', ')}</p><p>Likes: {data.likes}</p><h2>Saved designs</h2><p>{data.card.map(x=>x.designId).join(', ')||'No saved designs'}</p><h2>Enquiries</h2><p>{data.enquiries.map(x=>x.designId+' · '+fmt(x.createdAt)).join(', ')||'No enquiries'}</p>{u.hasAadhaar&&<Button onClick={view}>View identity document {data.maskedLast4&&'••••'+data.maskedLast4}</Button>}<Button disabled={busy} onClick={()=>change(!u.loginEnabled)}>{u.loginEnabled?'Disable':'Enable'} sign-in</Button>{message&&<p role="alert">{message}</p>}</div>;
}
