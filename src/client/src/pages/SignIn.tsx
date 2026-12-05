import {useState,type FormEvent} from 'react';
import {useNavigate,useSearchParams} from 'react-router-dom';
import {Button,Input} from '../components/ui';
import {localPath,send,useAccount,type Account} from '../lib/account';
import {demoImage} from '../lib/images';
export default function SignIn(){
 const [params,setParams]=useSearchParams(),navigate=useNavigate(),{accept}=useAccount();
 const mode=params.get('tab')||'login',register=mode==='register',reset=mode==='reset',login=!register&&!reset;
 const [stage,setStage]=useState(false),[identity,setIdentity]=useState({email:'',phone:''}),[pending,setPending]=useState(false),[error,setError]=useState(''),[hint,setHint]=useState('');
 function switchTo(tab:string){setStage(false);setError('');setHint('');const next=new URLSearchParams(params);next.set('tab',tab);setParams(next)}
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(pending)return;const data=Object.fromEntries(new FormData(e.currentTarget));setPending(true);setError('');
 try{if(login){const u=await send<Account>('auth/login',data);accept(u);navigate(localPath(params.get('returnTo')),{replace:true})}
 else if(!stage){const email=String(data.email),phone=String(data.phone||'');const r=await send<{devPhoneCode?:string}>(register?'auth/register/start':'auth/password/reset/start',register?{email,phone}:{email});setIdentity({email,phone});setHint(r.devPhoneCode?'Development phone code: '+r.devPhoneCode:'Check your verification message.');setStage(true)}
 else if(register){const u=await send<Account>('auth/register/verify',{...data,...identity});accept(u);navigate(localPath(params.get('returnTo')),{replace:true})}
 else{await send('auth/password/reset/verify',{...data,email:identity.email});switchTo('login');setHint('Your password has been updated.')}}catch(e){setError(e instanceof Error?e.message:'Please try again.')}finally{setPending(false)}}
 const field=(label:string,name:string,type='text',auto?:string)=><label key={name} className="block text-sm">{label}<Input key={name} className="mt-1" name={name} type={type} autoComplete={auto} required/></label>;
 return <main className="frame grid min-h-[60vh] gap-10 py-12 md:grid-cols-2"><div className="mx-auto w-full max-w-md"><p className="eyebrow">Your ShinAura account</p><h1 className="my-4 text-5xl">{login?'Sign in':register?'Create an account':'Reset password'}</h1>
 <div className="mb-6 flex gap-4">{['login','register'].map(t=><button type="button" key={t} aria-pressed={t===mode} className="chip" onClick={()=>switchTo(t)}>{t==='login'?'Sign in':'Register'}</button>)}</div>
 <form key={mode+stage} className="grid gap-4" onSubmit={submit}>{login?<>{field('Email or phone','identifier','text','username')}{field('Password','password','password','current-password')}</>:!stage?<>{field('Email','email','email','email')}{register&&field('Phone with country code','phone','tel','tel')}</>:<>{register&&field('Full name','fullName','text','name')}{field('Email verification code','emailCode','text','one-time-code')}{register&&field('Phone verification code','phoneCode','text','one-time-code')}{field('New password','password','password','new-password')}<p className="text-xs">Use at least eight characters with an uppercase letter, lowercase letter, number and symbol.</p></>}
 {hint&&<p role="status">{hint}</p>}{error&&<p role="alert" className="text-danger">{error}</p>}<Button disabled={pending} type="submit">{pending?'Please wait…':login?'Sign in':stage?'Confirm':'Send verification code'}</Button></form>
 {login&&<button onClick={()=>switchTo('reset')} className="text-link mt-4">Forgot password?</button>}</div><img className="hidden h-full max-h-[560px] w-full rounded-card object-cover md:block" src={demoImage('collections/collection-custom-band')} alt="Engraved gold bands"/></main>
}
