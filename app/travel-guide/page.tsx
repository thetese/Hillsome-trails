import Link from 'next/link';
import Image from '@/components/localized-image';
import { ArrowUpRight } from 'lucide-react';
import { Text } from '@/components/language';
import { CTA } from '@/components/ui';
import { travelArticles } from '@/lib/travel-guide';
import { localizeMetadata } from '@/lib/i18n/metadata';
import { getLanguagePreference } from '@/lib/i18n/server';
export async function generateMetadata(){const {language}=await getLanguagePreference();return localizeMetadata({title:'Rwanda Travel Guides: Gorilla Trekking, Seasons & Access',description:'Prepare for Rwanda with practical guides to gorilla trekking, the best seasons, accessible travel and trip costs.'},language,'/travel-guide');}
export default function GuidesPage(){return <><section className="page-intro"><span className="eyebrow"><Text>A LITTLE KNOWLEDGE GOES A LONG WAY</Text></span><h1><Text>Arrive curious.</Text><br/><em><Text>Travel prepared.</Text></em></h1><p><Text>Practical Rwanda travel advice, with official sources and the questions that help shape a better journey.</Text></p></section><section className="section"><div className="guide-grid">{travelArticles.map(article=><article key={article.slug}><Link className="guide-photo" href={`/travel-guide/${article.slug}`}><Image src={`/images/${article.image}`} alt={article.alt} fill sizes="(max-width:700px) 100vw, 33vw"/></Link><h2><Link href={`/travel-guide/${article.slug}`}><Text>{article.title}</Text></Link></h2><p><Text>{article.summary}</Text></p><Link className="text-link" href={`/travel-guide/${article.slug}`}><Text>Read the guide</Text><ArrowUpRight size={17}/></Link></article>)}</div><div className="resource-links"><Link href="/faq"><Text>Frequently asked questions</Text></Link><Link href="/pricing"><Text>Budgets & park fees</Text></Link><Link href="/rwanda#map"><Text>Explore the Rwanda map</Text></Link></div></section><CTA/></>;}
