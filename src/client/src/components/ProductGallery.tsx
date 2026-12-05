import {useEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,Expand,Pause,Play} from 'lucide-react';
import {Modal} from './ui';
export default function ProductGallery({images,name}:{images:string[];name:string}){
 const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[zoom,setZoom]=useState(false);
 const region=useRef<HTMLElement>(null),start=useRef<number|null>(null);
 const count=images.length,move=(n:number)=>setIndex(i=>(i+n+count)%count);
 useEffect(()=>{if(count<2||paused||zoom)return;const timer=setInterval(()=>{if(!document.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!region.current?.matches(':hover,:focus-within'))setIndex(i=>(i+1)%count)},3500);return()=>clearInterval(timer)},[count,paused,zoom]);
 return <section ref={region} aria-label="Design gallery"><div className="gallery-photo" onTouchStart={e=>start.current=e.touches[0].clientX} onTouchEnd={e=>{if(start.current!==null){const diff=e.changedTouches[0].clientX-start.current;if(Math.abs(diff)>45&&count>1)move(diff<0?1:-1)}start.current=null}}>
 <img key={index} src={images[index]} alt={name+', view '+(index+1)}/>
 <button className="gallery-expand" aria-label="Enlarge image" onClick={()=>setZoom(true)}><Expand size={18}/></button></div>
 {count>1&&<div className="gallery-strip"><div className="flex gap-2">{images.map((src,i)=><button className="gallery-thumb" key={src} aria-label={'Show view '+(i+1)} aria-pressed={index===i} onClick={()=>setIndex(i)}><img src={src} alt=""/></button>)}</div>
 <div className="flex items-center gap-2"><button aria-label="Previous view" onClick={()=>move(-1)}><ChevronLeft/></button><span>{index+1} / {count}</span><button aria-label="Next view" onClick={()=>move(1)}><ChevronRight/></button><button className="motion-reduce:hidden" aria-label={paused?'Resume gallery':'Pause gallery'} onClick={()=>setPaused(p=>!p)}>{paused?<Play size={15}/>:<Pause size={15}/>}</button></div></div>}
 {zoom&&<Modal title={name} onClose={()=>setZoom(false)}><img className="zoom-image" src={images[index]} alt={name+', enlarged view '+(index+1)}/></Modal>}</section>
}
