'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Search } from 'lucide-react';
import type { JournalPost } from '@/lib/journal-shared';
import { journalCategories, journalDate } from '@/lib/journal-shared';

function Cover({post,priority=false}:{post:JournalPost;priority?:boolean}) {
  const src=post.cover_image || '/images/rwanda-hills.webp';
  return <Image src={src} alt={post.image_alt || post.title} fill priority={priority} sizes="(max-width:700px) 100vw, (max-width:1100px) 50vw, 60vw" unoptimized={src.startsWith('http')}/>;
}
export function JournalBrowser({posts}:{posts:JournalPost[]}) {
  const [category,setCategory]=useState('All stories'), [search,setSearch]=useState('');
  const filtered=useMemo(()=>posts.filter(p=>(category==='All stories'||p.category===category) && (p.title+' '+p.excerpt+' '+p.category).toLowerCase().includes(search.trim().toLowerCase())),[category,search,posts]);
  const hero=filtered.find(p=>p.featured)||filtered[0];
  return <div className="journal-library">
    <div className="journal-toolbar"><div className="journal-filters" role="group" aria-label="Filter journal stories">
      {['All stories',...journalCategories].map(value=><button key={value} type="button" aria-pressed={category===value} className={category===value?'active':''} onClick={()=>setCategory(value)}>{value}</button>)}
    </div><label className="journal-search"><Search size={18}/><span className="sr-only">Search articles</span><input value={search} onChange={e=>setSearch(e.target.value)} type="search" placeholder="Search the Journal"/></label></div>
    {hero && <article className="journal-featured"><Link href={'/journal/'+hero.slug} className="journal-featured-image"><Cover post={hero} priority/></Link><div className="journal-featured-copy"><span className="journal-kicker">{hero.category} · {journalDate(hero.published_at)}</span><h2><Link href={'/journal/'+hero.slug}>{hero.title}</Link></h2><p>{hero.excerpt}</p><Link href={'/journal/'+hero.slug} className="text-link">Read the story <ArrowUpRight size={18}/></Link></div></article>}
    {filtered.length>1 && <><div className="journal-section-heading"><h2>More from the Journal</h2><span>{filtered.length} stories</span></div><div className="journal-grid">{filtered.filter(p=>p.slug!==hero?.slug).map(p=><article className="journal-card" key={p.slug}><Link href={'/journal/'+p.slug} className="journal-card-image"><Cover post={p}/></Link><div className="journal-card-copy"><span className="journal-kicker">{p.category} · {journalDate(p.published_at)}</span><h3><Link href={'/journal/'+p.slug}>{p.title}</Link></h3><p>{p.excerpt}</p><Link href={'/journal/'+p.slug} className="text-link">Read article <ArrowUpRight size={16}/></Link></div></article>)}</div></>}
    {!filtered.length && <div className="journal-empty"><h2>No stories found</h2><p>Try a different topic or search term.</p><button className="button outline" onClick={()=>{setCategory('All stories');setSearch('');}}>Show all stories</button></div>}
  </div>;
}
