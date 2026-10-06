import Link from 'next/link';
import { Text } from '@/components/language';
import { PhotoGallery } from '@/components/photo-gallery';
import { CTA } from '@/components/ui';
import { localizeMetadata } from '@/lib/i18n/metadata';
import { getLanguagePreference } from '@/lib/i18n/server';
export async function generateMetadata(){const {language}=await getLanguagePreference();return localizeMetadata({title:'Rwanda Photo Gallery: Wildlife, Forests & Lake Kivu',description:'Explore Rwanda in photographs: mountain gorillas, Akagera wildlife, Nyungwe rainforest, Lake Kivu and cultural heritage.'},language,'/gallery');}
export default function GalleryPage(){return <><section className="page-intro"><span className="eyebrow"><Text>PAUSE. LOOK CLOSER.</Text></span><h1><Text>A glimpse of</Text><br/><em><Text>what awaits.</Text></em></h1><p><Text>Wildlife, forest trails and lakeside light. Open a photograph to explore Rwanda’s different moods.</Text></p></section><section className="section"><PhotoGallery/><Link href="/social" className="text-link"><Text>Follow our Rwanda stories</Text> ↗</Link></section><CTA/></>;}
