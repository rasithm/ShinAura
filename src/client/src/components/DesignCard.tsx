import {useLists} from '../lib/lists';
import {Link} from 'react-router-dom';
import {ArrowUpRight,Heart} from 'lucide-react';
import type {Design} from '../lib/catalogue';
export default function DesignCard({design:d}:{design:Design}){
 const out=d.stockStatus==='out',url='/product/'+d.designCode,lists=useLists(),liked=lists.items.likes.some(i=>i.designCode===d.designCode);
 return <article className={'design-card '+(out?'unavailable':'')}><div className="tile">
 <Link to={url} aria-label={'View '+d.name}><img src={d.primaryImage} alt={d.name} loading="lazy"/>{d.hoverImage&&<img className="second" src={d.hoverImage} alt="" loading="lazy"/>}</Link>
 <button className="save" aria-label={(liked?'Unlike ':'Like ')+d.name} aria-pressed={liked} disabled={lists.busy} onClick={()=>lists.toggle('likes',d)}><Heart size={17} fill={liked?'currentColor':'none'}/></button>
 {out&&<span className="stock-label">Out of stock</span>}</div>
 <div className="flex items-center justify-between gap-2 mt-3"><p className="eyebrow">{d.category}</p>{d.orderCount!==undefined&&<small>{d.orderCount} enquiries</small>}</div><h2><Link to={url}>{d.name}</Link></h2><p className="text-sm text-muted">{d.metal}{d.stone&&d.stone!=='None'?' · '+d.stone:''}</p>
 <Link className="text-link mt-2" to={out?'/shop/'+d.category+'?stockStatus=in':url}>{out?'Enquire for similar':'View design'} <ArrowUpRight size={14}/></Link></article>
}
