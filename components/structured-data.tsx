import { siteUrl } from '@/lib/site';
import { reviewSources } from '@/lib/reviews';
export function StructuredData({data}: {data: Record<string, unknown>}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({'@context':'https://schema.org',...data}).replace(/</g,'\\u003c')}} />;
}
export function BusinessSchema() {
  return <StructuredData data={{'@type':'TravelAgency','@id':`${siteUrl}/#business`,name:'Hillsome Trails',url:siteUrl,logo:`${siteUrl}/images/Logo-Hillsome-1.svg`,image:`${siteUrl}/images/hero.webp`,telephone:'+250788320805',email:'info@hillsometrails.com',address:{'@type':'PostalAddress',addressLocality:'Kigali',addressCountry:'RW'},areaServed:{'@type':'Country',name:'Rwanda'},sameAs:['https://instagram.com/rwandahillsome/',reviewSources.tripadvisor,reviewSources.google]}} />;
}
export function BreadcrumbSchema({name,path}: {name: string; path: string}) {
  return <StructuredData data={{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Hillsome Trails',item:siteUrl},{'@type':'ListItem',position:2,name,item:`${siteUrl}${path}`}]}} />;
}
