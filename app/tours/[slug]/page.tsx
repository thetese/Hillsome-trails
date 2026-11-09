import { getLanguagePreference } from '@/lib/i18n/server';
import { localizeMetadata } from '@/lib/i18n/metadata';

import { LocalizedTag } from '@/components/localized-elements';

import { Text } from '@/components/language';
import { notFound } from 'next/navigation';
import Image from '@/components/localized-image';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Clock, Check, Users } from 'lucide-react';
import { collectionTitle, tours } from '@/lib/tours';
import { TourCard } from '@/components/ui';
import { PracticalInfo, FeeHint, BookingSteps } from '@/components/travel-support';
import { tourPlaces } from '@/lib/travel';
import { PrintItinerary } from '@/components/print-itinerary';
import { QuickTourRequest } from '@/components/quick-journey';
import { StructuredData, BreadcrumbSchema } from '@/components/structured-data';
import { translate } from '@/lib/i18n/translate';
import { siteUrl } from '@/lib/site';
import { FAQ } from '@/components/faq';

export function generateStaticParams() { return tours.map(tour => ({ slug: tour.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = tours.find(item => item.slug === slug);
  const {language} = await getLanguagePreference();
  return localizeMetadata({ title: tour?.title ?? 'Journey not found', description: tour?.summary },language,`/tours/${slug}`);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = tours.find(item => item.slug === slug);
  if (!tour) notFound();
  const enquiry = `/plan?tour=${tour.slug}&mode=enquiry`;
  const style = tour.sample ? 'Personalised sample' : tour.collection === 'luxury' ? 'Private luxury' : tour.collection === 'group' ? 'Group / private' : 'Private & tailor-made';
  const related = tours.filter(item => item.slug !== slug).sort((a, b) => Number(b.collection === tour.collection) + Number(b.category === tour.category) - Number(a.collection === tour.collection) - Number(a.category === tour.category)).slice(0, 3);
  const {language}=await getLanguagePreference();
  return <>
    <BreadcrumbSchema name={translate(tour.title,language)} path={`/tours/${slug}`}/><StructuredData data={{'@type':'TouristTrip',name:translate(tour.title,language),description:translate(tour.summary,language),url:`${siteUrl}/tours/${slug}`,image:`${siteUrl}/images/${tour.image}`,touristType:translate(style,language),provider:{'@id':`${siteUrl}/#business`},itinerary:{'@type':'ItemList',itemListElement:tour.itinerary.map((item,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'Thing',name:translate(item.title,language),description:translate(item.description,language)}}))}}}/>
    <section className="tour-hero"><Image src={`/images/${tour.image}`} alt={tour.imageAlt} fill priority sizes="100vw" /><div className="hero-shade" /><div><Link href={`/tours?collection=${tour.collection}`} className="breadcrumb"><Text>{"Our journeys / "}</Text>{<Text>{collectionTitle(tour.collection)}</Text>}</Link><h1>{<Text>{tour.title}</Text>}</h1><p><MapPin size={18} />{tour.bookingPortal === '/community' ? <Link href="/community" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}>{<Text>{tour.place}</Text>}</Link> : <Text>{tour.place}</Text>}<span><Text>{"·"}</Text></span><Clock size={18} />{<Text>{tour.duration}</Text>}{<Text>{tour.sample && <span className="sample-label"><Text>{"Sample programme"}</Text></span>}</Text>}</p></div></section>
    <div className="journey-facts"><div><Clock size={21} /><span><Text>{"Time to explore"}</Text><strong>{<Text>{tour.duration}</Text>}</strong></span></div><div><MapPin size={21} /><span><Text>{"Starting point"}</Text><strong><Text>{"Kigali, Rwanda"}</Text></strong></span></div><div><Users size={21} /><span><Text>{"Your experience"}</Text><strong>{<Text>{style}</Text>}</strong></span></div></div>
    <section className="section tour-detail">
      <div>
        <span className="eyebrow"><Text>{"A JOURNEY TO REMEMBER"}</Text></span><h2>{<Text>{tour.description}</Text>}</h2><p>{<Text>{tour.summary}</Text>}</p>
        <h3><Text>{"What makes it special"}</Text></h3><ul className="highlights">{<Text>{tour.highlights.map(item => <li key={item}><Check size={18} />{<Text>{item}</Text>}</li>)}</Text>}</ul>
        <div className="tour-inclusions" id="inclusions"><span className="eyebrow"><Text>{"THE PRACTICAL DETAILS"}</Text></span><h3>{<Text>{tour.inclusions.length ? 'What’s included' : tour.sample ? 'Arrangements made for you' : 'Your personalised package'}</Text>}</h3>
          {<Text>{tour.inclusions.length > 0 && <><p><Text>{"Published package inclusions. Hillsome Trails team will confirm the final arrangements in your quotation."}</Text></p><ul className="highlights">{<Text>{tour.inclusions.map(item => <li key={item}><Check size={18} aria-hidden="true" />{<Text>{item}</Text>}</li>)}</Text>}</ul></>}</Text>}
          {<Text>{tour.packageNote && <p className="package-note">{<Text>{tour.packageNote}</Text>}{tour.bookingPortal === '/community' && <> <Link className="text-link" href="/community"><Text>{"Explore Community Impact "}</Text><ArrowUpRight size={15} /></Link></>}</p>}</Text>}
          {<Text>{tour.sample && <ul className="highlights">{<Text>{['Transport and accommodation matched to your access needs', 'Sign language interpretation where required', 'Flexible pacing and activity choices'].map(item => <li key={item}><Check size={18} aria-hidden="true" />{<Text>{item}</Text>}</li>)}</Text>}</ul>}</Text>}
          {<Text>{!!tour.optional?.length && <div className="package-extras"><h4><Text>{"Optional, by arrangement"}</Text></h4><ul>{<Text>{tour.optional.map(item => <li key={item}>{<Text>{item}</Text>}</li>)}</Text>}</ul></div>}</Text>}
          {<Text>{!!tour.exclusions?.length && <div className="package-extras"><h4><Text>{"Not included"}</Text></h4><ul>{<Text>{tour.exclusions.map(item => <li key={item}>{<Text>{item}</Text>}</li>)}</Text>}</ul></div>}</Text>}
        </div>
        <LocalizedTag as="nav" className="tour-section-links" aria-label="Journey details"><a href="#itinerary">{<Text>{tour.sample ? 'Programme outline' : 'Itinerary'}</Text>}</a><a href="#inclusions"><Text>{"Inclusions"}</Text></a><a href="#practical"><Text>Preparation</Text></a><a href="#tour-questions"><Text>{"Before you go"}</Text></a></LocalizedTag>
        <div className="itinerary-heading" id="itinerary"><span className="eyebrow"><Text>{"THE TRAIL AHEAD"}</Text></span><h3>{<Text>{tour.sample ? 'Your experience, shaped around you.' : tour.days === 1 ? 'Your day, step by step.' : 'Your journey, day by day.'}</Text>}</h3><p>{<Text>{tour.sample ? 'These are programme themes. Hillsome Trails team will agree a daily schedule and suitable arrangements with you.' : 'A published route, ready to personalise around your dates and interests.'}</Text>}</p></div>
        <ol className="journey-timeline">{<Text>{tour.itinerary.map((item, index) => <li key={item.title}><span className="timeline-number">{<Text>{String(index + 1).padStart(2, '0')}</Text>}</span><div><h4>{<Text>{item.title}</Text>}</h4><p>{<Text>{item.description}</Text>}</p></div></li>)}</Text>}</ol>
        
        <PrintItinerary/><PracticalInfo places={tourPlaces(tour)}/>
        <div className="note"><strong><Text>{"Good to know"}</Text></strong><p><Text>{"Dates, permits, accommodation and prices require confirmation in your personal quotation. Activities may depend on timing and availability. Wildlife sightings are never guaranteed."}</Text></p></div>
        <div className="journey-questions" id="tour-questions"><h3><Text>{"Before we set off"}</Text></h3><FAQ items={[
          { question: 'What is included in my journey?', answer: 'Hillsome Trails team will confirm transport, guiding, meals, accommodation, permits and any optional activities in your quotation. Review the agreed inclusions before confirming.' },
          { question: 'Can this journey be adjusted for me?', answer: 'Tell us about your interests, pace, accommodation preferences and any accessibility needs. We will discuss suitable arrangements for your chosen journey.' },
          { question: 'Does a reservation request confirm my booking?', answer: 'A request starts a conversation. Your booking is confirmed only after Hillsome Trails team has checked availability and you have completed the agreed confirmation steps.' },
        ]} /></div>
      </div>
      <aside className="booking-card"><span className="eyebrow"><Text>{"YOUR JOURNEY, YOUR PACE"}</Text></span><h3><Text>Room for your own story.</Text></h3><p>{<Text>{tour.sample ? 'A sample programme, adapted to your interests and access needs.' : 'A personal journey, tailored to your pace and preferences.'}</Text>}</p><dl><div><dt><Text>{"Departure"}</Text></dt><dd><Text>{"Kigali"}</Text></dd></div><div><dt><Text>{"Travel style"}</Text></dt><dd>{<Text>{style}</Text>}</dd></div><div><dt><Text>{"Price"}</Text></dt><dd><Link href="/pricing"><Text>See budget guidance</Text></Link></dd></div></dl><FeeHint tour={tour}/><Link href={enquiry} className="button outline"><Text>{"Tell us what interests you "}</Text><ArrowUpRight size={18} /></Link><details className="tour-dates-optional"><summary><Text>Already have dates in mind?</Text></summary><QuickTourRequest tourSlug={tour.slug}/></details>{<Text>{tour.bookingPortal && (tour.bookingPortal === '/community' ? <Link className="group-portal-link" href="/community"><Text>{"Explore Community Impact "}</Text><ArrowUpRight size={15} /></Link> : <a className="group-portal-link" href={tour.bookingPortal} target="_blank" rel="noreferrer"><Text>{"Have a group code? Open the existing portal "}</Text><ArrowUpRight size={15} /></a>)}</Text>}<small><Text>{"Explore ideas with us first. Any booking or payment would be agreed separately."}</Text></small><Link className="text-link" href="/booking-terms"><Text>Payment & cancellation</Text></Link><a href="https://wa.me/250788320805" target="_blank" rel="noopener noreferrer"><Text>Chat on WhatsApp</Text></a><a href="tel:+250788320805"><Text>{"Prefer to talk? +250 788 320 805"}</Text></a><BookingSteps compact/></aside>
    </section>
    <section className="section related"><span className="eyebrow"><Text>{"KEEP EXPLORING"}</Text></span><h2><Text>{"Another trail to follow."}</Text></h2><div className="tour-grid">{<Text>{related.map(item => <TourCard key={item.slug} tour={item} />)}</Text>}</div></section>
    <div className="mobile-journey-bar"><div><span>{<Text>{tour.duration}</Text>}<Text>{" · "}</Text>{<Text>{tour.sample ? 'Sample programme' : 'Personal journey'}</Text>}</span><strong><Text>{"Follow your curiosity."}</Text></strong></div><Link className="button" href={enquiry}><Text>{"Explore this journey "}</Text><ArrowUpRight size={18} /></Link></div>
  </>;
}
