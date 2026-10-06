import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Image from '@/components/localized-image';
import { Text } from '@/components/language';
import { DestinationGrid, DestinationNavigation } from '@/components/discovery';
import { TourCard } from '@/components/ui';
import { PhotoGallery } from '@/components/photo-gallery';
import { destinationPhotos } from '@/lib/trail-photos';
import { destinationFor, destinations } from '@/lib/discovery';
import { PracticalInfo } from '@/components/travel-support';
import { type PracticalKey } from '@/lib/travel';
import { BreadcrumbSchema } from '@/components/structured-data';
import { tours } from '@/lib/tours';
import { localizeMetadata } from '@/lib/i18n/metadata';
import { getLanguagePreference } from '@/lib/i18n/server';

export const dynamicParams = false;
export function generateStaticParams() { return destinations.map(destination => ({ slug: destination.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = destinationFor(slug);
  const { language } = await getLanguagePreference();
  return localizeMetadata({ title: destination?.seoTitle ?? 'Destination not found', description: destination?.summary }, language,`/rwanda/${slug}`);
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = destinationFor(slug);
  if (!destination) notFound();
  const related = destination.tourSlugs.map(tourSlug => tours.find(tour => tour.slug === tourSlug)!);
  return <>
    <BreadcrumbSchema name={destination.title} path={`/rwanda/${slug}`}/>
    <section className="destination-hero"><Image src={`/images/${destination.image}`} alt={destination.imageAlt} fill priority sizes="100vw" /><div className="hero-shade" /><div className="destination-hero-copy"><Link href="/rwanda" className="breadcrumb"><Text>Discover Rwanda</Text> / <Text>{destination.title}</Text></Link><span className="eyebrow"><Text>{destination.tag}</Text></span><h1><Text>{destination.name}</Text></h1><p><Text>{destination.summary}</Text></p><a href="#destination-story" className="button cream"><Text>Get to know this place</Text><ArrowUpRight size={18} /></a></div></section>
    <DestinationNavigation current={slug} />
    <section className="section destination-story" id="destination-story">
      <div className="section-heading"><div><span className="eyebrow"><Text>A PLACE TO UNDERSTAND</Text></span><h2><Text>{destination.subtitle}</Text></h2></div><p><Text>{destination.intro}</Text></p></div>
      <div className="destination-experiences"><span className="eyebrow"><Text>WHAT YOU CAN EXPERIENCE</Text></span><div className="service-grid">{destination.experiences.map((experience, index) => <article className="experience-card" key={experience.title}><span className="experience-number">{String(index + 1).padStart(2, '0')}</span><h3><Text>{experience.title}</Text></h3><p><Text>{experience.text}</Text></p></article>)}</div></div>
      <div className="destination-planning"><div><span className="eyebrow"><Text>MAKING ROOM FOR YOU</Text></span><h3><Text>Plan your visit with local knowledge.</Text></h3><p><Text>{destination.planning}</Text></p><a className="text-link" href={destination.source} target="_blank" rel="noreferrer"><Text>More destination information from Visit Rwanda</Text><ArrowUpRight size={17} /></a></div><aside><h3><Text>Make it your own.</Text></h3><p><Text>Tell us the place that interests you, your dates and your preferred pace. We will help connect the experiences into a personal journey.</Text></p><Link href="/plan" className="button"><Text>Talk to our local team</Text><ArrowUpRight size={18} /></Link><Link href="/services" className="text-link"><Text>See how we can help</Text><ArrowUpRight size={17} /></Link></aside></div>
    </section>
    {destinationPhotos[slug] && <section className="section destination-photo-story"><div className="section-heading"><div><span className="eyebrow"><Text>FROM OUR TRAILS</Text></span><h2><Text>A closer look.</Text></h2></div><Link className="text-link" href="/gallery"><Text>Explore our photo gallery</Text><ArrowUpRight size={18}/></Link></div><PhotoGallery key={slug} photos={destinationPhotos[slug]}/></section>}
    <section className="section destination-practical"><PracticalInfo places={[slug as PracticalKey]}/><div className="note"><h3><Text>Plan the budget as well as the route.</Text></h3><p><Text>Park entry, permits, transport and accommodation have separate costs. Check the official fee references and request a complete quotation for your dates.</Text></p><Link className="button outline" href="/pricing"><Text>Budgets & park fees</Text><ArrowUpRight size={17}/></Link></div></section>
    <section className="section related"><div className="section-heading"><div><span className="eyebrow"><Text>WHEN YOU’RE READY TO EXPLORE</Text></span><h2><Text>Journey ideas for this place.</Text></h2></div><div><p><Text>Use these routes as inspiration. Each one can be discussed and personalised with our team.</Text></p><Link href="/tours" className="text-link"><Text>Explore all journeys</Text><ArrowUpRight size={18} /></Link></div></div><div className="tour-grid">{related.map(tour => <TourCard key={tour.slug} tour={tour} />)}</div></section>
    <section className="section"><span className="eyebrow"><Text>ANOTHER SIDE OF RWANDA</Text></span><h2><Text>Keep your curiosity moving.</Text></h2><DestinationGrid compact exclude={slug} /></section>
  </>;
}
