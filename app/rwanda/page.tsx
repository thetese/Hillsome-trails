import { localizeMetadata } from '@/lib/i18n/metadata';
import { getLanguagePreference } from '@/lib/i18n/server';

import { Text } from '@/components/language';
import Image from '@/components/localized-image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CTA } from '@/components/ui';

export async function generateMetadata() { const {language} = await getLanguagePreference(); return localizeMetadata({ title: 'Discover Rwanda', description: 'Explore Rwanda’s volcanic mountains, savannah, rainforest, Kigali and the shores of Lake Kivu.' },language); }
const destinations = [
  { title: 'Volcanoes', subtitle: 'Into the mist', text: 'Forested foothills, mountain gorillas and a remarkable encounter with the wild.', image: 'rwanda-hills.webp', alt: 'Green volcanic mountains in Rwanda', slug: 'gorilla-trekking', tag: 'PRIMATES & MOUNTAINS' },
  { title: 'Akagera', subtitle: 'The open savannah', text: 'Slow down, look closer. Wildlife, lakes and the unexpected around every bend.', image: 'Igihe-103.webp', alt: 'Rhinoceros in the vegetation of Akagera', slug: 'akagera-in-a-day', tag: 'WILDLIFE & SAFARI' },
  { title: 'Kigali', subtitle: 'A city with stories', text: 'Art, markets and local perspectives. Your introduction to the Rwanda of today.', image: 'StoryKast2.webp', alt: 'Kigali Convention Centre and the surrounding city', slug: 'kigali-discovery', tag: 'CULTURE & CITY LIFE' },
  { title: 'Nyungwe', subtitle: 'Beneath the canopy', text: 'Rainforest trails and green horizons. Find your own way beneath the canopy.', image: 'nyungwe-canopy.webp', alt: 'Visitors on the canopy walkway in Nyungwe forest', slug: 'nyungwe-adventure', tag: 'RAINFOREST & DISCOVERY' },
  { title: 'Lake Kivu', subtitle: 'A gentler rhythm', text: 'Lake shores, quiet islands and a little time to breathe. Explore the experiences along Kivu’s shores.', image: 'lake-kivu.webp', alt: 'Green islands and blue water on Lake Kivu', slug: 'best-of-lake-kivu', tag: 'LAKE & RELAXATION' },
];

export default function Page() {
  return <>
    <section className="editorial-intro discovery-intro"><div className="editorial-copy"><span className="eyebrow"><Text>{"THE LAND OF A THOUSAND HILLS"}</Text></span><h1><Text>{"One country."}</Text><br /><Text>{"So many "}</Text><em><Text>{"worlds."}</Text></em></h1><p><Text>{"Follow the landscape from volcanic mountains to open savannah, rainforest and quiet lake shores."}</Text></p><a className="text-link" href="#destinations"><Text>{"Find a place that moves you "}</Text><ArrowUpRight size={18} /></a></div><div className="editorial-photo"><Image src="/images/kivu-shore.webp" alt="An island surrounded by the calm waters of Lake Kivu" fill priority sizes="(max-width:700px) 100vw, 50vw" /><span className="image-caption"><Text>{"LAKE KIVU, RWANDA"}</Text></span></div></section>
    <section className="section" id="destinations"><div className="section-heading"><div><span className="eyebrow"><Text>{"LET THE LANDSCAPE LEAD"}</Text></span><h2><Text>{"Where will your"}</Text><br /><Text>{"curiosity "}</Text><em><Text>{"take you?"}</Text></em></h2></div><p><Text>{"Each place has its own pace and personality. Connect a few, or take your time in one."}</Text></p></div><div className="destination-grid">{<Text>{destinations.map(destination => <Link href={`/tours/${destination.slug}`} className="destination-card" key={destination.title}><Image src={`/images/${destination.image}`} alt={destination.alt} fill sizes="(max-width:700px) 100vw, 50vw" /><div><span className="eyebrow">{<Text>{destination.tag}</Text>}</span><h2>{<Text>{destination.title}</Text>}</h2><h3>{<Text>{destination.subtitle}</Text>}</h3><p>{<Text>{destination.text}</Text>}</p><span className="destination-link"><Text>{"Explore a journey "}</Text><ArrowUpRight size={18} /></span></div></Link>)}</Text>}</div></section><CTA />
  </>;
}
