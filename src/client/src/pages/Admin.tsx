import {useState,type FormEvent,type ReactNode} from 'react';
import {Link,Navigate,useNavigate} from 'react-router-dom';
import {send,useAccount,type Account} from '../lib/account';
import {useCatalogue} from '../lib/catalogue';
import {Button,Input} from '../components/ui';

const sections=[['Users','users'],['Products','designs'],['Create product','designs/new'],['Customisation requests','custom-requests'],['Settings','settings']] as const;
export function AdminLogin(){
 const {accept,user}=useAccount(),navigate=useNavigate();
 const [busy,setBusy]=useState(false),[error,setError]=useState('');
 if(user?.role==='admin')return <Navigate to="/admin" replace/>;
 async function login(e:FormEvent<HTMLFormElement>){
 e.preventDefault();setError('');setBusy(true);
 try{const account=await send<Account>('admin/login',Object.fromEntries(new FormData(e.currentTarget)));accept(account);navigate('/admin',{replace:true})}
 catch(e){setError(e instanceof Error?e.message:'Unable to sign in')}finally{setBusy(false)}
 }
 return <main className="frame py-12"><form onSubmit={login} className="mx-auto grid max-w-md gap-4"><h1 className="text-4xl">Studio sign in</h1><label>Email<Input autoComplete="username" type="email" name="email" required/></label><label>Password<Input autoComplete="current-password" type="password" name="password" required/></label>{error&&<p role="alert">{error}</p>}<Button type="submit" disabled={busy}>{busy?'Signing in…':'Sign in'}</Button></form></main>;
}
export function AdminShell({children}:{children:ReactNode}){
 const {user,loading}=useAccount();
 if(loading)return <p role="status">Opening studio…</p>;
 if(!user||user.role!=='admin')return <Navigate to="/admin/login" replace/>;
 return <main className="frame grid items-start gap-8 py-10 lg:grid-cols-[15rem_1fr]"><nav aria-label="Studio navigation" className="grid grid-cols-2 gap-2 lg:grid-cols-1"><Link to="/admin" className="font-semibold text-maroon">Studio dashboard</Link>{sections.map(([name,path])=><Link className="rounded-card border border-border p-3 text-ink hover:text-maroon focus-visible:ring-2" key={path} to={'/admin/'+path}>{name}</Link>)}</nav><section className="min-w-0">{children}</section></main>;
}
export function Dashboard(){
 const {data,error,retry}=useCatalogue<Record<string,number>>('admin/dashboard');
 const cards=[['Customers','users'],['Complete profiles','complete'],['Enquiries this week','enquiries'],['New custom requests','requests']];
 return <><h1 className="mb-6 text-4xl">Studio overview</h1>{error?<p role="alert">Unable to load the overview. <button onClick={retry}>Retry</button></p>:!data?<p role="status">Loading overview…</p>:<dl className="grid gap-4 sm:grid-cols-2">{cards.map(([label,key])=><div key={key} className="rounded-card border border-border bg-cream p-5"><dt>{label}</dt><dd className="text-4xl text-maroon">{data[key]}</dd></div>)}</dl>}</>;
}
