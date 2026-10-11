'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { JournalPost } from '@/lib/journal-shared';
import { journalBlocks, journalCategories, journalDate } from '@/lib/journal-shared';

function newArticle():JournalPost{return {slug:'',title:'',excerpt:'',body:'',category:'Travel stories',cover_image:'/images/rwanda-hills.webp',image_alt:'',author:'Hillsome Trails Editorial',status:'draft',featured:false,published_at:null,seo_title:'',seo_description:''};}
function slugify(value:string){return value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s-]/g,'').trim().replace(/\s+/g,'-').replace(/-+/g,'-').slice(0,100);}
function datetimeLocal(value:string|null){if(!value)return '';const d=new Date(value);if(Number.isNaN(d.getTime()))return '';return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);}
export function JournalEditor({staffEmail}:{staffEmail:string}) {
 const [rows,setRows]=useState<JournalPost[]>([]),[item,setItem]=useState<JournalPost>(newArticle()),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[error,setError]=useState(''),[preview,setPreview]=useState(false);
 async function load(){try{const r=await fetch('/api/staff/journal',{cache:'no-store'});const data=await r.json();if(!r.ok)throw new Error(data.error||'Cannot load articles.');setRows(data.posts);}catch(e){setError(e instanceof Error?e.message:'Could not load articles.');}}
 useEffect(()=>{void load();},[]);
 const set=(patch:Partial<JournalPost>)=>setItem(old=>({...old,...patch}));
 async function save(mode:'draft'|'published'){
  setError('');setMessage('');
  const copy={...item,status:mode,published_at:mode==='published'?(item.published_at||new Date().toISOString()):null};
  setBusy(true);
  try{const r=await fetch('/api/staff/journal',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(copy)});const data=await r.json();if(!r.ok)throw new Error(data.error||'Could not save article.');setItem(data.post);await load();setMessage(mode==='draft'?'Draft saved.':new Date(copy.published_at||0)>new Date()?'Article scheduled for publication.':'Article published.');}catch(e){setError(e instanceof Error?e.message:'Could not save article.');}finally{setBusy(false);}
 }
 async function upload(file:File|undefined){
  if(!file)return;setBusy(true);setError('');setMessage('');
  try{const form=new FormData();form.append('image',file);const r=await fetch('/api/staff/journal/upload',{method:'POST',body:form});const data=await r.json();if(!r.ok)throw new Error(data.error||'Upload failed.');set({cover_image:data.url,image_alt:item.image_alt||item.title});setMessage('Cover photo uploaded. Save the article to keep it.');}catch(e){setError(e instanceof Error?e.message:'Upload failed.');}finally{setBusy(false);}
 }
 return <div className="journal-admin">
  <aside className="journal-admin-panel"><p>Signed in as {staffEmail}</p><button type="button" className="button" onClick={()=>{setItem(newArticle());setMessage('');setError('');setPreview(false);}}>+ New article</button><h3>Saved articles</h3>{!rows.length&&<p>No database articles yet. Launch features remain visible on the public Journal.</p>}{rows.map(post=><button className={item.id===post.id?'selected':''} key={post.id} onClick={()=>{setItem(post);setPreview(false);setError('');setMessage('');}}>{post.title}<small>{post.status==='published'?(new Date(post.published_at||0)>new Date()?'Scheduled':'Published'):'Draft'} · {journalDate(post.published_at)}</small></button>)}</aside>
  <div className="journal-admin-main"><h2>{item.id?'Edit article':'Create an article'}</h2><p>Write an original story, prepare its search description and publish when it is ready.</p>
   {error&&<p role="alert" className="form-error">{error}</p>}{message&&<p role="status">{message}</p>}
   <div className="journal-admin-fields">
    <label className="journal-admin-wide">Headline<input value={item.title} maxLength={180} onChange={e=>set({title:e.target.value,slug:(!item.slug||item.slug===slugify(item.title))?slugify(e.target.value):item.slug})}/></label>
    <label>URL slug<input value={item.slug} maxLength={100} onChange={e=>set({slug:slugify(e.target.value)})}/></label>
    <label>Category<select value={item.category} onChange={e=>set({category:e.target.value as JournalPost['category']})}>{journalCategories.map(c=><option key={c}>{c}</option>)}</select></label>
    <label className="journal-admin-wide">Short introduction<textarea value={item.excerpt} rows={3} maxLength={500} onChange={e=>set({excerpt:e.target.value})}/></label>
    <label className="journal-admin-wide">Article body <span className="journal-admin-note">Separate paragraphs with blank lines. Begin subheadings with ## followed by a space.</span><textarea rows={16} value={item.body} maxLength={10000} onChange={e=>set({body:e.target.value})}/></label>
    <label>Author<input value={item.author} maxLength={120} onChange={e=>set({author:e.target.value})}/></label>
    <label>Publish date & time <span className="journal-admin-note">Choose a future date to schedule. Leave blank to publish now.</span><input type="datetime-local" value={datetimeLocal(item.published_at)} onChange={e=>set({published_at:e.target.value?new Date(e.target.value).toISOString():null})}/></label>
    <label className="journal-admin-wide">Cover photo <span className="journal-admin-note">JPEG, PNG, WebP or AVIF, maximum 6 MB.</span><input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={busy} onChange={e=>void upload(e.target.files?.[0])}/></label>
    <label className="journal-admin-wide">Cover image URL <span className="journal-admin-note">Or use an existing website image, for example /images/rwanda-hills.webp.</span><input value={item.cover_image} maxLength={1200} onChange={e=>set({cover_image:e.target.value})}/></label>
    <label className="journal-admin-wide">Photo description (alt text)<input value={item.image_alt} maxLength={220} onChange={e=>set({image_alt:e.target.value})}/></label>
    <label className="journal-admin-wide">Search engine title<input value={item.seo_title} maxLength={180} onChange={e=>set({seo_title:e.target.value})}/></label>
    <label className="journal-admin-wide">Search engine description<input value={item.seo_description} maxLength={500} onChange={e=>set({seo_description:e.target.value})}/></label>
    <label className="journal-admin-wide journal-check"><input type="checkbox" checked={item.featured} onChange={e=>set({featured:e.target.checked})}/> Feature this story in the Journal</label>
   </div>
   <div className="journal-admin-actions"><button className="button outline" disabled={busy} onClick={()=>void save('draft')}>Save as draft / unpublish</button><button className="button" disabled={busy} onClick={()=>void save('published')}>{busy?'Saving…':item.published_at&&new Date(item.published_at)>new Date()?'Schedule article':'Publish article'}</button><button className="button outline" type="button" onClick={()=>setPreview(p=>!p)}>{preview?'Close preview':'Preview text'}</button>{item.status==='published'&&item.published_at&&new Date(item.published_at)<=new Date()&&<Link target="_blank" className="text-link" href={'/journal/'+item.slug}>View live story ↗</Link>}</div>
   {preview&&<div className="journal-preview"><small>{item.category} · {item.author}</small><h2>{item.title||'Untitled story'}</h2><p>{item.excerpt}</p>{journalBlocks(item.body).map((block,i)=>block.kind==='heading'?<h3 key={i}>{block.text}</h3>:<p key={i}>{block.text}</p>)}</div>}
  </div></div>;
}
