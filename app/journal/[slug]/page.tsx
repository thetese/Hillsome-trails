import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { publishedJournalPost, publishedJournalPosts, journalDate } from '@/lib/journal';
import { siteUrl } from '@/lib/site';
import { journalBlocks } from '@/lib/journal-shared';
import { CTA } from '@/components/ui';
import '../journal.css';

export const dynamic='force-dynamic';
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const post=await publishedJournalPost(slug);
 if(!post)return {title:'Article not found',robots:{index:false,follow:false}};
 return {title:post.seo_title||post.title,description:post.seo_description||post.excerpt,alternates:{canonical:'/journal/'+post.slug},openGraph:{type:'article' as const,title:post.title,description:post.excerpt,url:siteUrl+'/journal/'+post.slug,images:[{url:post.cover_image.startsWith('http')?post.cover_image:siteUrl+post.cover_image,alt:post.image_alt}],publishedTime:post.published_at||undefined,modifiedTime:post.updated_at||post.published_at||undefined}};
}
function StoryBody({body}:{body:string}) {
 return <div className="journal-article-body">{journalBlocks(body).map((block,i)=>block.kind==='heading'?<h2 key={i}>{block.text}</h2>:<p key={i}>{block.text}</p>)}</div>;
}
export default async function JournalArticle({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const post=await publishedJournalPost(slug);if(!post)notFound();
 const more=(await publishedJournalPosts()).filter(p=>p.slug!==slug).slice(0,2);
 const cover=post.cover_image||'/images/rwanda-hills.webp',url=siteUrl+'/journal/'+post.slug;
 const schema={'@context':'https://schema.org','@type':'BlogPosting',headline:post.title,description:post.seo_description||post.excerpt,image:[cover.startsWith('http')?cover:siteUrl+cover],datePublished:post.published_at,dateModified:post.updated_at||post.published_at,author:{'@type':'Organization',name:post.author},publisher:{'@type':'Organization',name:'Hillsome Trails'},mainEntityOfPage:url};
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/><article className="journal-article"><div className="journal-article-top"><Link href="/journal" className="journal-back"><ArrowLeft size={17}/> All stories</Link><span className="journal-kicker">{post.category} · {journalDate(post.published_at)}</span><h1>{post.title}</h1><p>{post.excerpt}</p><div className="journal-byline">By {post.author} <span aria-hidden="true">·</span> {journalDate(post.published_at)}</div></div><figure className="journal-article-cover"><Image src={cover} alt={post.image_alt||post.title} fill sizes="100vw" priority unoptimized={cover.startsWith('http')}/></figure><div className="journal-prose-layout"><StoryBody body={post.body}/><aside className="journal-aside"><span className="eyebrow">TRAVEL WITH HILLSOME</span><h2>Turn inspiration into an unforgettable journey.</h2><p>Share the places and experiences that speak to you, and let our local team help plan the details.</p><Link className="button" href="/plan">Plan your journey <ArrowUpRight size={16}/></Link></aside></div></article>{more.length>0&&<section className="journal-section journal-related"><div className="journal-section-heading"><h2>Keep exploring</h2><Link className="text-link" href="/journal">The Journal <ArrowUpRight size={17}/></Link></div><div className="journal-grid">{more.map(item=><article key={item.slug} className="journal-card"><Link className="journal-card-image" href={'/journal/'+item.slug}><Image fill src={item.cover_image} unoptimized={item.cover_image.startsWith('http')} alt={item.image_alt} sizes="(max-width:700px) 100vw, 45vw"/></Link><div className="journal-card-copy"><span className="journal-kicker">{item.category}</span><h3><Link href={'/journal/'+item.slug}>{item.title}</Link></h3><p>{item.excerpt}</p></div></article>)}</div></section>}<CTA/></>;
}
