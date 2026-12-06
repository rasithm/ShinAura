import {useEffect,useState,type FormEvent} from 'react';
import {Link,useNavigate,useParams} from 'react-router-dom';
import {api} from '../lib/api';
import {useCatalogue} from '../lib/catalogue';
import {Input,Textarea,Select,Button} from '../components/ui';

interface Fields{_id?:string;__v?:number;designCode?:string;name?:string;category?:string;metal?:string;stone?:string;occasion?:string;gender?:string;productType?:string;description?:string;careNotes?:string;customisable?:boolean;stockStatus?:string;visibility?:string;primaryImage?:string;hoverImage?:string;gallery?:string[]}
export default function DesignEditor(){const {id}=useParams();return id?<Existing id={id}/>:<Form design={{}}/>}
function Existing({id}:{id:string}){const {data,error,retry}=useCatalogue<Fields>('admin/products/'+id);return error?<p role="alert">Unable to load design. <button onClick={retry}>Retry</button></p>:data?<Form design={data}/>:<p role="status">Loading design…</p>}
function Images({name,label,required,multiple}:{name:string;label:string;required?:boolean;multiple?:boolean}){
 const [files,setFiles]=useState<File[]>([]),[urls,setUrls]=useState<string[]>([]);
 useEffect(()=>{const links=files.map(f=>URL.createObjectURL(f));setUrls(links);return()=>links.forEach(link=>URL.revokeObjectURL(link))},[files]);
 return <div><label>{label}<input className="block w-full" type="file" name={name} accept="image/png,image/jpeg,image/webp" multiple={multiple} required={required} onChange={e=>setFiles(Array.from(e.target.files??[]))}/></label><div className="flex flex-wrap gap-2">{urls.map(url=><img key={url} className="h-16 w-16 rounded-card object-cover" src={url} alt={label+' preview'}/>)}</div></div>;
}
function Form({design:d}:{design:Fields}){
 const navigate=useNavigate(),[busy,setBusy]=useState(false),[error,setError]=useState('');
 async function save(e:FormEvent<HTMLFormElement>){
 e.preventDefault();if(busy)return;const body=new FormData(e.currentTarget);
 const removed=body.getAll('removeGallery').map(Number);body.delete('removeGallery');
 if(d._id){body.set('version',String(d.__v));body.set('removeGallery',JSON.stringify(removed))}
 body.set('customisable',String(body.has('customisable')));
 for(const key of ['primary','hover','gallery']){
 const list=body.getAll(key).filter((f):f is File=>f instanceof File&&f.size>0);body.delete(key);
 if(list.some(f=>f.size>5*1024*1024)||(key==='gallery'&&(d.gallery?.length??0)-removed.length+list.length>6)){setError('Use images up to 5 MB and up to six gallery images.');return}
 list.forEach(f=>body.append(key,f));
 }
 setBusy(true);setError('');try{await api('admin/products'+(d._id?'/'+d._id:''),{method:d._id?'PATCH':'POST',body});navigate('/admin/designs')}
 catch(e){setError(e instanceof Error?e.message:'Unable to save design')}finally{setBusy(false)}
 }
 return <><Link className="text-link" to="/admin/designs">All products</Link><h1 className="my-4 text-4xl">{d._id?'Edit design':'Create design'}</h1><form className="grid min-w-0 gap-4" onSubmit={save}><div className="grid gap-4 sm:grid-cols-2">{(['designCode','name','metal','stone','occasion','gender','productType'] as const).map((k,i)=><label key={k}>{['Design code','Name','Metal','Stone','Occasion','Gender','Product type'][i]}<Input name={k} defaultValue={d[k]} required={i<2} maxLength={i===0?60:160}/></label>)}<label>Category<Select name="category" defaultValue={d.category??'gold'}>{['gold','diamond','polki','gemstone','silver'].map(o=><option key={o}>{o}</option>)}</Select></label></div><label>Description<Textarea name="description" defaultValue={d.description} maxLength={4000}/></label><label>Care notes<Textarea name="careNotes" defaultValue={d.careNotes} maxLength={2000}/></label><label><input type="checkbox" name="customisable" defaultChecked={d.customisable??true}/> Customisation available</label><label>Stock<Select name="stockStatus" defaultValue={d.stockStatus??'in'}><option value="in">In stock</option><option value="out">Out of stock</option></Select></label><label>Visibility<Select name="visibility" defaultValue={d.visibility??'draft'}><option value="draft">Draft</option><option value="visible">Publish</option><option value="invisible">Hidden</option></Select></label>
 <p>Use JPG, PNG or WebP up to 5 MB each. Portrait or square images work best.</p>
 {d.primaryImage&&<img className="h-20 w-20 object-cover" src={d.primaryImage} alt="Current primary"/>}<Images required={!d._id} name="primary" label="Primary image"/>
 {d.hoverImage&&<label><img className="h-20 w-20 object-cover" src={d.hoverImage} alt="Current hover"/><input name="removeHover" type="checkbox" value="true"/> Remove hover image</label>}<Images name="hover" label="Hover image"/>
 <div className="flex flex-wrap gap-2">{d.gallery?.map((url,i)=><label key={i}><img className="h-20 w-20 object-cover" src={url} alt={'Gallery image '+(i+1)}/><input type="checkbox" name="removeGallery" value={i}/> Remove {i+1}</label>)}</div><Images name="gallery" label="Gallery images" multiple/>
 {error&&<p role="alert">{error}</p>}<Button type="submit" disabled={busy}>{busy?'Saving…':'Save design'}</Button></form></>;
}
