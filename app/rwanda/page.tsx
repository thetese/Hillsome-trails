import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CTA } from '@/components/ui';

export const metadata = { title: 'Discover Rwanda', description: 'Explore Rwanda’s volcanic mountains, savannah, rainforest, Kigali and the shores of Lake Kivu.' };
const destinations = [
  { title: 'Volcanoes', subtitle: 'Into the mist', text: 'Forested foothills, mountain gorillas and a remarkable encounter with the wild.', image: 'rwanda-hills.webp', alt: 'Green volcanic mountains in Rwanda', slug: 'gorilla-trekking', tag: 'PRIMATES & MOUNTAINS' },
  { title: 'Akagera', subtitle: 'The open savannah', text: 'Slow down, look closer. Wildlife, lakes and the unexpected around every bend.', image: 'Igihe-103.webp', alt: 'Rhinoceros in the vegetation of Akagera', slug: 'akagera-in-a-day', tag: 'WILDLIFE & SAFARI' },
  { title: 'Kigali', subtitle: 'A city with stories', text: 'Art, markets and local perspectives. Your introduction to the Rwanda of today.', image: 'StoryKast2.webp', alt: 'Kigali Convention Centre and the surrounding city', slug: 'kigali-discovery', tag: 'CULTURE & CITY LIFE' },
  { title: 'Nyungwe', subtitle: 'Beneath the canopy', text: 'Rainforest trails and green horizons. Add time in the forest to a fuller Rwanda journey.', image: 'nyungwe-canopy.webp', alt: 'Visitors on the canopy walkway in Nyungwe forest', slug: 'best-of-rwanda', tag: 'RAINFOREST & DISCOVERY' },
  { title: 'Lake Kivu', subtitle: 'A gentler rhythm', text: 'Lake shores, quiet islands and a little time to breathe. Ask us to weave Kivu into your itinerary.', image: 'lake-kivu.webp', alt: 'Green islands and blue water on Lake Kivu', slug: 'best-of-rwanda', tag: 'LAKE & RELAXATION' },
];

export default function Page() {
  return <>
    <section className="editorial-intro discovery-intro"><div className="editorial-copy"><span className="eyebrow">THE LAND OF A THOUSAND HILLS</span><h1>One country.<br />So many <em>worlds.</em></h1><p>Follow the landscape from volcanic mountains to open savannah, rainforest and quiet lake shores.</p><a className="text-link" href="#destinations">Find a place that moves you <ArrowUpRight size={18} /></a></div><div className="editorial-photo"><Image src="/images/kivu-shore.webp" alt="An island surrounded by the calm waters of Lake Kivu" fill priority sizes="(max-width:700px) 100vw, 50vw" /><span className="image-caption">LAKE KIVU, RWANDA</span></div></section>
    <section className="section" id="destinations"><div className="section-heading"><div><span className="eyebrow">LET THE LANDSCAPE LEAD</span><h2>Where will your<br />curiosity <em>take you?</em></h2></div><p>Each place has its own pace and personality. Connect a few, or take your time in one.</p></div><div className="destination-grid">{destinations.map(destination => <Link href={`/tours/${destination.slug}`} className="destination-card" key={destination.title}><Image src={`/images/${destination.image}`} alt={destination.alt} fill sizes="(max-width:700px) 100vw, 50vw" /><div><span className="eyebrow">{destination.tag}</span><h2>{destination.title}</h2><h3>{destination.subtitle}</h3><p>{destination.text}</p><span className="destination-link">Explore a journey <ArrowUpRight size={18} /></span></div></Link>)}</div></section><CTA />
  </>;
}
