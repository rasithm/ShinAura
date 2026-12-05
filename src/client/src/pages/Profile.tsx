import {useState,type FormEvent} from 'react';
import {Navigate,Link,useSearchParams} from 'react-router-dom';
import {useCatalogue} from '../lib/catalogue';
import {useAccount,send,localPath,type Account} from '../lib/account';
import {api} from '../lib/api';
import {Button,Input,ErrorState} from '../components/ui';
type ProfileData=Account&{hasAadhaar:boolean};
function ProfileForm({data,refresh}:{data:ProfileData;refresh:()=>void}){
 const {accept}=useAccount(),[params]=useSearchParams(),[busy,setBusy]=useState(false),[notice,setNotice]=useState(''),[error,setError]=useState('');
 const history=useCatalogue<{items:{designCode:string;createdAt:string}[]}>('profile/enquiries');
 async function run(action:()=>Promise<void>){if(busy)return;setBusy(true);setNotice('');setError('');try{await action()}catch(e){setError(e instanceof Error?e.message:'Request failed')}finally{setBusy(false)}}
 function save(e:FormEvent<HTMLFormElement>){e.preventDefault();const b=Object.fromEntries([...new FormData(e.currentTarget)].filter(([,v])=>v!==''));void run(async()=>{const updated=await send<ProfileData>('profile',b,'PATCH');accept(updated);refresh()})}
 return <div className="grid gap-8 lg:grid-cols-[3fr_2fr]"><section><h2 className="text-3xl">Your details</h2><p className="my-3">{data.profileComplete?'Your profile is complete.':'Complete the highlighted details to enquire about a design.'}</p>
 <form className="grid gap-4" onSubmit={save}>{(['fullName','email','phone','address','pincode'] as const).map(k=><label key={k} className="text-sm">{({fullName:'Full name',email:'Email',phone:'Phone with country code',address:'Address',pincode:'Pincode'})[k]}{data.missingFields.includes(k)&&' · Required'}<Input className={data.missingFields.includes(k)?'border-maroon':''} name={k} defaultValue={data[k]||''} required/></label>)}
 <details><summary>Verify a changed email or phone</summary>{(['email','phone'] as const).map(k=><div className="my-3" key={k}><button type="button" className="text-link" disabled={busy} onClick={e=>{const v=(e.currentTarget.form?.elements.namedItem(k) as HTMLInputElement).value;void run(async()=>{const r=await send<{devPhoneCode?:string}>('profile/verify/start',{[k]:v});setNotice(r.devPhoneCode?'Development phone code: '+r.devPhoneCode:'Check your verification message.')})}}>Send {k} code</button><Input aria-label={k+' code'} name={k+'Code'}/></div>)}</details><Button type="submit" disabled={busy}>Save profile</Button></form>
 {data.profileComplete&&params.has('returnTo')&&<Link className="text-link mt-3" to={localPath(params.get('returnTo'))}>Back to design</Link>}</section>
 <aside className="grid content-start gap-6"><section className="rounded-card bg-cream p-6"><h2 className="text-3xl">Optional identity document</h2><p className="my-3 text-sm">Aadhaar is optional. Choose an image or PDF up to 5 MB.</p>
 {data.hasAadhaar&&<button className="text-link" disabled={busy} onClick={()=>run(async()=>{await api('profile/aadhaar',{method:'DELETE'});refresh()})}>Remove document</button>}
 <input type="file" aria-label="Upload optional Aadhaar" accept="application/pdf,image/jpeg,image/png,image/webp" className="block w-full text-sm" disabled={busy} onChange={e=>{const f=e.target.files?.[0];if(!f)return;if(f.size>5*1024*1024){setError('Choose a file smaller than 5 MB');return}void run(async()=>{const body=new FormData();body.append('file',f);await api('profile/aadhaar',{method:'POST',body});refresh()})}}/></section>
 <section><h2 className="text-3xl">Enquiry history</h2>{history.error?<ErrorState retry={history.retry}/>:!history.data?<p>Loading history…</p>:history.data.items.length?<ul>{history.data.items.map((i,n)=><li key={n}><Link className="text-link" to={'/product/'+i.designCode}>{i.designCode}</Link> · {new Date(i.createdAt).toLocaleDateString()}</li>)}</ul>:<p>No enquiries yet.</p>}</section></aside>
 <p role="status">{notice}</p>{error&&<p role="alert">{error}</p>}</div>
}
function OwnProfile(){const {data,error,retry}=useCatalogue<ProfileData>('profile');return <main className="frame py-10"><h1 className="mb-8 text-5xl">My profile</h1>{data?<ProfileForm data={data} refresh={retry}/>:error?<ErrorState retry={retry}/>:<p>Loading profile…</p>}</main>}
export default function Profile(){const {user,loading}=useAccount();return loading?<main className="frame py-12">Loading profile…</main>:user?<OwnProfile/>:<Navigate replace to="/signin?returnTo=/profile"/>}
