import { publishedJournalPosts } from '@/lib/journal';
import { siteUrl } from '@/lib/site';
export const dynamic='force-dynamic';
function escapeXML(value:string){return value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');}
export async function GET(){
 const posts=await publishedJournalPosts();
 const items=posts.slice(0,30).map(p=>'<item><title>'+escapeXML(p.title)+'</title><link>'+siteUrl+'/journal/'+p.slug+'</link><guid isPermaLink="true">'+siteUrl+'/journal/'+p.slug+'</guid><pubDate>'+new Date(p.published_at||0).toUTCString()+'</pubDate><description>'+escapeXML(p.excerpt)+'</description></item>').join('');
 const xml='<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>The Hillsome Journal</title><link>'+siteUrl+'/journal</link><description>Rwanda travel stories and updates from Hillsome Trails.</description><language>en</language>'+items+'</channel></rss>';
 return new Response(xml,{headers:{'Content-Type':'application/rss+xml; charset=utf-8','Cache-Control':'public, s-maxage=300, stale-while-revalidate=600'}});
}
