import {useLists} from '../lib/lists';
import {useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {ArrowRight,Heart,Share2} from 'lucide-react';
import {useCatalogue,type Design} from '../lib/catalogue';
import {api} from '../lib/api';
import ProductGallery from '../components/ProductGallery';
import DesignCard from '../components/DesignCard';
import {ErrorState,Skeleton} from '../components/ui';
import '../styles/product.css';
function Recent({design}:{design:Design}){
 const [items,setItems]=useState<Design[]>([]);
 useEffect(()=>{const c=new AbortController();let codes:string[]=[];
 try{const parsed:unknown=JSON.parse(localStorage.getItem('studio.recent')||'[]');if(Array.isArray(parsed))codes=parsed.filter((v):v is string=>typeof v==='string'&&/^[a-z0-9-]{1,64}$/i.test(v)&&v!==design.designCode).slice(0,4);localStorage.setItem('studio.recent',JSON.stringify([design.designCode,...codes]))}catch{/* private browsing */}
 Promise.all(codes.map(code=>api<Design>('designs/'+code,{signal:c.signal}).catch(()=>null))).then(rows=>{if(!c.signal.aborted)setItems(rows.filter((d):d is Design=>!!d))});return()=>c.abort()
 },[design.designCode]);
 return items.length?<section className="product-related"><h2>Recently viewed</h2><div className="catalogue-grid">{items.map(d=><DesignCard key={d.designCode} design={d}/>)}</div></section>:null
}
function Detail({design:d}:{design:Design}){
 const lists=useLists();
 const similar=useCatalogue<{items:Design[]}>('designs/'+encodeURIComponent(d.designCode)+'/similar');
 const [notice,setNotice]=useState('');const signedOut='/signin?returnTo='+encodeURIComponent('/product/'+d.designCode),out=d.stockStatus==='out';
 async function share(){try{if(navigator.share)await navigator.share({title:d.name,url:location.href});else{await navigator.clipboard.writeText(location.href);setNotice('Link copied')}}catch(e){if(!(e instanceof DOMException&&e.name==='AbortError'))setNotice('Copy the address from your browser to share this design.')}}
 const buy=<Link className="btn-primary gap-3" to={out?'/shop/'+d.category+'?stockStatus=in':signedOut}>{out?'Enquire for similar':'Sign in to buy'}<ArrowRight size={16}/></Link>;
 return <><p className="crumb"><Link to="/">Home</Link> / <Link to={'/shop/'+d.category}>{d.category}</Link> / {d.name}</p><div className="product-layout">
 <ProductGallery name={d.name} images={[...new Set([d.primaryImage,...(d.gallery??[])])]}/>
 <section className="product-copy"><p className="eyebrow">{d.category} collection</p><h1>{d.name}</h1><p className="design-code">{d.designCode}</p><p className="product-intro">{d.description}</p>
 <dl className="design-specs">{[['Metal',d.metal],['Stone',d.stone],['Occasion',d.occasion]].filter(([,v])=>v&&v!=='None').map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
 {out&&<p className="mb-3 text-sm">Out of stock</p>}<div className="buy-actions">{buy}<button className="round-control" aria-label="Like design" aria-pressed={lists.items.likes.some(i=>i.designCode===d.designCode)} onClick={()=>lists.toggle('likes',d)}><Heart size={17}/></button><button className="round-control" aria-label="Share design" onClick={share}><Share2 size={17}/></button></div><p role="status">{notice}</p>
 <button className="text-link" disabled={lists.busy} onClick={()=>lists.toggle('card',d)}>{lists.items.card.some(i=>i.designCode===d.designCode)?'Remove from card':'Add to card'}</button>{lists.error&&<p role="alert">{lists.error}</p>}<details><summary>Design details</summary><p>{d.productType} · {d.metal}. {d.customisable?'Personal variations are available through the studio.':''}</p></details><details><summary>Care guide</summary><p>{d.careNotes}</p></details></section></div>
 {similar.data?.items.length?<section className="product-related"><h2>Similar designs</h2><div className="catalogue-grid">{similar.data.items.slice(0,4).map(item=><DesignCard key={item.designCode} design={item}/>)}</div></section>:null}
 <Recent design={d}/><div className="mobile-buy"><span>{d.name}</span>{buy}</div></>
}
export default function Product(){
 const {code=''}=useParams();const {data,error,retry}=useCatalogue<Design>('designs/'+encodeURIComponent(code));
 return <main className="frame shop-page product-page">{data?<Detail key={code} design={data}/>:error==='Not found'?<section className="py-16"><h1>Design unavailable</h1><p className="my-4">Explore other pieces in the collection.</p><Link to="/shop/all" className="text-link">Browse designs</Link></section>:error?<ErrorState retry={retry}/>:<Skeleton/>}</main>
}
