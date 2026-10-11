import { randomUUID } from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { database, errorResponse, jsonBody, requireStaff, sameOrigin, ServiceError } from '@/lib/requests-server';
import { journalCategories, type JournalPost } from '@/lib/journal-shared';

export const dynamic='force-dynamic';
function string(value:unknown,max:number){return typeof value==='string'?value.trim().slice(0,max+1):'';}
function parsePost(value:Record<string,unknown>):JournalPost {
 const id=string(value.id,40);
 if(id&&!/^[0-9a-f-]{36}$/i.test(id))throw new ServiceError('Invalid article reference.',400);
 const title=string(value.title,180),slug=string(value.slug,100),excerpt=string(value.excerpt,500),body=string(value.body,10000),cover=string(value.cover_image,1200),alt=string(value.image_alt,220),author=string(value.author,120),seoTitle=string(value.seo_title,180),seoDescription=string(value.seo_description,500);
 if(title.length<5||title.length>180||!(/^[a-z0-9]+(-[a-z0-9]+)*$/).test(slug)||slug.length>100||excerpt.length<20||excerpt.length>500||body.length<50||body.length>10000)throw new ServiceError('Add a valid title, URL, introduction and article body.',400);
 if(!journalCategories.includes(value.category as JournalPost['category']))throw new ServiceError('Choose a valid category.',400);
 if(!cover.startsWith('/images/')&&!(/^https:\/\/[^\s]+$/).test(cover))throw new ServiceError('Use an image from the library or an HTTPS image URL.',400);
 if(alt.length<5||alt.length>220||author.length<2||author.length>120||seoTitle.length>180||seoDescription.length>500)throw new ServiceError('Check the author, photo description and SEO fields.',400);
 if(value.status!=='draft'&&value.status!=='published')throw new ServiceError('Invalid publication status.',400);
 const published=value.status==='published'?(value.published_at?new Date(String(value.published_at)):new Date()):null;
 if(published&&(!Number.isFinite(published.getTime())||published.getFullYear()<2020))throw new ServiceError('Choose a valid publication date.',400);
 return {id:id||randomUUID(),slug,title,excerpt,body,category:value.category as JournalPost['category'],cover_image:cover,image_alt:alt,author,status:value.status,featured:value.featured===true,published_at:published?published.toISOString():null,seo_title:seoTitle,seo_description:seoDescription,updated_at:new Date().toISOString()};
}
export async function GET(){
 try {await requireStaff();const posts=await database<JournalPost[]>('hillsome_journal_posts?select=*&order=updated_at.desc&limit=200');return Response.json({posts},{headers:{'Cache-Control':'no-store'}});}catch(error){return errorResponse(error);}
}
export async function POST(request:Request){
 try {sameOrigin(request);await requireStaff();const body=await jsonBody(request);const parsed=parsePost(body);
 const rows=await database<JournalPost[]>('hillsome_journal_posts?on_conflict=id&select=*',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=representation'},body:JSON.stringify(parsed)});
 revalidatePath('/journal');revalidatePath('/journal/'+parsed.slug);revalidatePath('/sitemap.xml');
 return Response.json({post:rows[0]},{headers:{'Cache-Control':'no-store'}});
 }catch(error){return errorResponse(error);}
}
