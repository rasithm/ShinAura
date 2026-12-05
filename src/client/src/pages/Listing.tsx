import {useState} from 'react';
import {Link,useParams,useSearchParams} from 'react-router-dom';
import {SlidersHorizontal,X} from 'lucide-react';
import {Button,EmptyState,ErrorState,Modal,Skeleton} from '../components/ui';
import DesignCard from '../components/DesignCard';
import {useCatalogue,type Listing as ListingResult,type Design} from '../lib/catalogue';
import '../styles/catalogue.css';
const choices:Record<string,string[]>={category:['gold','diamond','polki','gemstone','silver'],metal:['Gold','White gold','Silver'],stone:['Ruby','Diamond','Polki','Emerald','None'],occasion:['Everyday','Bridal','Celebration'],gender:['Women','Men','Unisex'],productType:['Ring','Necklace','Earrings','Bangle','Pendant'],stockStatus:['in','out']};
const labels:Record<string,string>={category:'Category',metal:'Metal',stone:'Stone',occasion:'Occasion',gender:'Gender',productType:'Design type',stockStatus:'Availability'};
const label=(v:string)=>v==='in'?'In stock':v==='out'?'Out of stock':v.charAt(0).toUpperCase()+v.slice(1);
function Results({query,onClear}:{query:string;onClear:()=>void}){
 const [page,setPage]=useState(1),[prior,setPrior]=useState<Design[]>([]);
 const {data,error,retry}=useCatalogue<ListingResult>('designs?'+query+'&page='+page+'&limit=8');
 const items=[...prior,...(data?.items??[])];return <>{data&&<p className="my-4 text-xs text-muted">{data.total} designs</p>}
 <div className="catalogue-grid">{items.map(d=><DesignCard key={d.designCode} design={d}/>)}{!data&&!error&&Array.from({length:4},(_,i)=><Skeleton key={i}/>)}</div>
 {error&&<ErrorState retry={retry}/>} {data&&!items.length&&<EmptyState><h2 className="font-heading text-3xl">No designs match these filters</h2><p className="my-3">Try another stone, metal or occasion.</p><Button variant="secondary" onClick={onClear}>Clear filters</Button></EmptyState>}
 {data&&items.length<data.total&&<div className="my-8 text-center"><Button variant="secondary" onClick={()=>{setPrior(items);setPage(page+1)}}>Load more designs</Button></div>}</>
}
export default function Listing(){
 const {category='all'}=useParams(),[params,setParams]=useSearchParams(),[draft,setDraft]=useState<URLSearchParams|null>(null);
 const current=new URLSearchParams();for(const key of [...Object.keys(choices),'q','sort']){const v=params.get(key);if(v)current.set(key,v)}if(!current.has('productType')&&params.has('type'))current.set('productType',(params.get('type')||'').replace(/s$/i,''));
 if(category!=='all')current.set('category',category);
 const update=(k:string,v:string)=>{const next=new URLSearchParams(params);if(v)next.set(k,v);else next.delete(k);if(k==='productType')next.delete('type');setParams(next)};
 const title=category==='all'?'All designs':label(category)+' jewellery';
 const active=[...current.entries()].filter(([k])=>k!=='sort'&&!(k==='category'&&category!=='all'));
 const {data:settings}=useCatalogue<{showOrderCount:boolean}>('designs?limit=1');
 return <main className="frame shop-page"><p className="crumb"><Link to="/">Home</Link> / Collections</p><h1>{title}</h1>
 <div className="catalogue-tools"><button className="btn-secondary gap-2" onClick={()=>setDraft(new URLSearchParams(current))}><SlidersHorizontal size={16}/>Filters{active.length?' ('+active.length+')':''}</button>
 <label>Sort <select value={current.get('sort')||'newest'} onChange={e=>update('sort',e.target.value)}><option value="newest">Newest</option><option value="name">Name A–Z</option><option value="likes">Most liked</option>{settings?.showOrderCount&&<option value="enquiries">Most enquired</option>}</select></label></div>
 <div className="flex flex-wrap gap-2">{active.map(([k,v])=><button className="chip inline-flex items-center gap-2" key={k} aria-label={'Remove '+v} onClick={()=>update(k,'')}>{label(v)} <X size={12}/></button>)}</div>
 <Results key={current.toString()} query={current.toString()} onClear={()=>setParams({})}/>
 {draft&&<Modal title="Filter designs" onClose={()=>setDraft(null)}><form className="filter-form" onSubmit={e=>{e.preventDefault();if(category!=='all')draft.delete('category');setParams(draft);setDraft(null)}}>
 {Object.entries(choices).filter(([k])=>k!=='category'||category==='all').map(([k,options])=><label key={k}>{labels[k]}<select className="field" value={draft.get(k)||''} onChange={e=>{const next=new URLSearchParams(draft);if(e.target.value)next.set(k,e.target.value);else next.delete(k);setDraft(next)}}><option value="">All</option>{options.map(v=><option key={v} value={v}>{label(v)}</option>)}</select></label>)}
 <div className="flex justify-between items-center gap-4"><button type="button" className="text-link" onClick={()=>setDraft(new URLSearchParams())}>Clear all</button><Button type="submit">Apply filters</Button></div></form></Modal>}</main>
}
