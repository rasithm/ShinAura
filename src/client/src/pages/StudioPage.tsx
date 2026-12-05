import {useEffect} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {ArrowRight,Mail,Phone} from 'lucide-react';
import {useConfig} from '../config';
import {demoImage} from '../lib/images';
const sources=import.meta.glob<string>('../../content/*.md',{eager:true,query:'?raw',import:'default'});
export default function StudioPage(){
 const {pathname}=useLocation(),slug=pathname.slice(1),config=useConfig();
 const raw=sources['../../content/'+slug+'.md']??sources['../../content/404.md'];
 const [heading,intro,...blocks]=raw.trim().split(/\r?\n\s*\r?\n/),title=heading.slice(2);
 useEffect(()=>{const original=document.title,meta=document.querySelector<HTMLMetaElement>('meta[name="description"]'),old=meta?.content;document.title=title+' | ShinAura';if(meta)meta.content=intro;return()=>{document.title=original;if(meta&&old!==undefined)meta.content=old}},[title,intro]);
 const contact=['contact','find-us','privacy'].includes(slug),error=['Page not found','Something went wrong'].includes(title);
 return <main className="frame studio-info"><nav aria-label="Breadcrumb" className="crumb"><Link to="/">Home</Link> / {title}</nav><div className="info-grid"><article><h1>{title}</h1><p className="info-lead">{intro}</p>{blocks.map((block,i)=>block.startsWith('## ')?<h2 key={i}>{block.slice(3)}</h2>:<p key={i}>{block}</p>)}
 {contact&&<div className="info-contact">{config.publicPhoneDisplay&&<a href={'tel:'+config.publicPhoneDisplay.replace(/[^+\d]/g,'')}><Phone size={16}/>{config.publicPhoneDisplay}</a>}<a href={'mailto:'+config.email}><Mail size={16}/>{config.email}</a></div>}
 {slug==='500'&&<button className="btn-secondary mr-4" onClick={()=>location.reload()}>Try again</button>}
 <Link className="text-link mt-6" to={error&&slug==='500'?'/':'/shop/all'}>{error&&slug==='500'?'Return home':'Explore designs'} <ArrowRight size={16}/></Link></article>
 {!error&&<aside><img src={demoImage('collections/collection-custom-band')} alt="Engraved gold bands from the studio collection"/><Link to="/custom">Start a custom design <ArrowRight size={16}/></Link></aside>}</div></main>
}
