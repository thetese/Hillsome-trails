import Link from 'next/link';
import Image from '@/components/localized-image';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { Text } from '@/components/language';
import { CTA } from '@/components/ui';
import { BreadcrumbSchema, StructuredData } from '@/components/structured-data';
import { travelArticles } from '@/lib/travel-guide';
import { getLanguagePreference } from '@/lib/i18n/server';
import { localizeMetadata } from '@/lib/i18n/metadata';
import { translate } from '@/lib/i18n/translate';
import { siteUrl } from '@/lib/site';
export const dynamicParams=false;
export function generateStaticParams(){return travelArticles.map(a=>({slug:a.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const a=travelArticles.find(a=>a.slug===slug);const {language}=await getLanguagePreference();return localizeMetadata({title:a?.title??'Guide not found',description:a?.summary},language,`/travel-guide/${slug}`);}
export default async function GuidePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const article=travelArticles.find(a=>a.slug===slug);if(!article)notFound();const {language}=await getLanguagePreference();return <><BreadcrumbSchema name={translate(article.title,language)} path={`/travel-guide/${slug}`}/><StructuredData data={{'@type':'Article',headline:translate(article.title,language),description:translate(article.summary,language),image:`${siteUrl}/images/${article.image}`,author:{'@type':'Organization',name:'Hillsome Trails'},datePublished:'2026-10-06',dateModified:'2026-10-06',inLanguage:language,mainEntityOfPage:`${siteUrl}/travel-guide/${slug}`}}/><section className="editorial-intro"><div className="editorial-copy"><Link className="eyebrow" href="/travel-guide"><Text>RWANDA TRAVEL ADVICE</Text></Link><h1><Text>{article.title}</Text></h1><p><Text>{article.summary}</Text></p><span className="fine-print"><Text>Updated 6 October 2026</Text></span></div><div className="editorial-photo"><Image src={`/images/${article.image}`} alt={article.alt} fill priority sizes="(max-width:700px) 100vw, 50vw"/></div></section><article className="section resource-body">{article.sections.map(s=><section key={s.title}><h2><Text>{s.title}</Text></h2><p><Text>{s.text}</Text></p></section>)}<div className="note"><strong><Text>Check the details for your travel date.</Text></strong><p><Text>Rules, fees and arrangements can change. Use the official source and discuss your route with Hillsome Trails team before confirming.</Text></p><a href={article.source} className="text-link" target="_blank" rel="noopener noreferrer"><Text>Read the source information</Text><ArrowUpRight size={16}/></a></div><div className="resource-links"><Link href={`/rwanda/${article.destination}`}><Text>Destination guide</Text></Link><Link href="/pricing"><Text>Budgets & park fees</Text></Link><Link href="/faq"><Text>Frequently asked questions</Text></Link></div></article><CTA/></>;}
