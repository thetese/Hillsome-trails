import type { Metadata } from 'next';
import type { Language } from './language';
import { translate } from './translate';
import { siteUrl } from '@/lib/site';
export function localizeMetadata(metadata: Metadata, language: Language, path = '/'): Metadata {
  const title = typeof metadata.title === 'string' ? translate(metadata.title, language) : metadata.title && 'default' in metadata.title ? {...metadata.title, default:translate(metadata.title.default,language)} : metadata.title;
  const description=metadata.description ? translate(metadata.description,language) : metadata.description;
  const socialTitle=typeof title==='string'?title:title&&'default' in title?title.default:'Hillsome Trails';
  return {...metadata,metadataBase:new URL(siteUrl),title,description,alternates:{...metadata.alternates,canonical:path},icons:metadata.icons??{icon:[{url:'/icon.svg',type:'image/svg+xml'},{url:'/favicon.ico',sizes:'any'}],shortcut:'/icon.svg',apple:'/apple-icon.png'},openGraph:{type:'website',siteName:'Hillsome Trails',title:socialTitle,description:description??undefined,url:path,images:[{url:'/images/hero.webp',width:1920,height:1280,alt:'Rwanda with Hillsome Trails'}]},twitter:{card:'summary_large_image',title:socialTitle,description:description??undefined,images:['/images/hero.webp']}};
}
