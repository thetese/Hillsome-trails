import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Clock, Check, Users } from 'lucide-react';
import { collectionTitle, tours } from '@/lib/tours';
import { TourCard } from '@/components/ui';
import { FAQ } from '@/components/faq';

export function generateStaticParams() { return tours.map(tour => ({ slug: tour.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = tours.find(item => item.slug === slug);
  return { title: tour?.title ?? 'Journey not found', description: tour?.summary };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = tours.find(item => item.slug === slug);
  if (!tour) notFound();
  const enquiry = `/plan?tour=${tour.slug}&mode=enquiry`;
  const style = tour.sample ? 'Personalised sample' : tour.collection === 'luxury' ? 'Private luxury' : tour.collection === 'group' ? 'Group / private' : 'Private & tailor-made';
  const related = tours.filter(item => item.slug !== slug).sort((a, b) => Number(b.collection === tour.collection) + Number(b.category === tour.category) - Number(a.collection === tour.collection) - Number(a.category === tour.category)).slice(0, 3);
  return <>
    <section className="tour-hero"><Image src={`/images/${tour.image}`} alt={tour.imageAlt} fill priority sizes="100vw" /><div className="hero-shade" /><div><Link href={`/tours?collection=${tour.collection}`} className="breadcrumb">Our journeys / {collectionTitle(tour.collection)}</Link><h1>{tour.title}</h1><p><MapPin size={18} />{tour.place}<span>·</span><Clock size={18} />{tour.duration}{tour.sample && <span className="sample-label">Sample programme</span>}</p></div></section>
    <div className="journey-facts"><div><Clock size={21} /><span>Time to explore<strong>{tour.duration}</strong></span></div><div><MapPin size={21} /><span>Starting point<strong>Kigali, Rwanda</strong></span></div><div><Users size={21} /><span>Your experience<strong>{style}</strong></span></div></div>
    <section className="section tour-detail">
      <div>
        <span className="eyebrow">A JOURNEY TO REMEMBER</span><h2>{tour.description}</h2><p>{tour.summary}</p>
        <h3>What makes it special</h3><ul className="highlights">{tour.highlights.map(item => <li key={item}><Check size={18} />{item}</li>)}</ul>
        <nav className="tour-section-links" aria-label="Journey details"><a href="#itinerary">{tour.sample ? 'Programme outline' : 'Itinerary'}</a><a href="#inclusions">Inclusions</a><a href="#tour-questions">Before you go</a></nav>
        <div className="itinerary-heading" id="itinerary"><span className="eyebrow">THE TRAIL AHEAD</span><h3>{tour.sample ? 'Your experience, shaped around you.' : tour.days === 1 ? 'Your day, step by step.' : 'Your journey, day by day.'}</h3><p>{tour.sample ? 'These are programme themes. The team will agree a daily schedule and suitable arrangements with you.' : 'A published route, ready to personalise around your dates and interests.'}</p></div>
        <ol className="journey-timeline">{tour.itinerary.map((item, index) => <li key={item.title}><span className="timeline-number">{String(index + 1).padStart(2, '0')}</span><div><h4>{item.title}</h4><p>{item.description}</p></div></li>)}</ol>
        <div className="tour-inclusions" id="inclusions"><span className="eyebrow">THE PRACTICAL DETAILS</span><h3>{tour.inclusions.length ? 'What’s included' : tour.sample ? 'Arrangements made for you' : 'Your personalised package'}</h3>
          {tour.inclusions.length > 0 && <><p>Published package inclusions. The team will confirm the final arrangements in your quotation.</p><ul className="highlights">{tour.inclusions.map(item => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}</ul></>}
          {tour.packageNote && <p className="package-note">{tour.packageNote}</p>}
          {tour.sample && <ul className="highlights">{['Transport and accommodation matched to your access needs', 'Sign language interpretation where required', 'Flexible pacing and activity choices'].map(item => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}</ul>}
          {!!tour.optional?.length && <div className="package-extras"><h4>Optional, by arrangement</h4><ul>{tour.optional.map(item => <li key={item}>{item}</li>)}</ul></div>}
          {!!tour.exclusions?.length && <div className="package-extras"><h4>Not included</h4><ul>{tour.exclusions.map(item => <li key={item}>{item}</li>)}</ul></div>}
        </div>
        <div className="note"><strong>Good to know</strong><p>Dates, permits, accommodation and prices require confirmation in your personal quotation. Activities may depend on timing and availability. Wildlife sightings are never guaranteed.</p></div>
        <div className="journey-questions" id="tour-questions"><h3>Before we set off</h3><FAQ items={[
          { question: 'What is included in my journey?', answer: 'The team will confirm transport, guiding, meals, accommodation, permits and any optional activities in your quotation. Review the agreed inclusions before confirming.' },
          { question: 'Can this journey be adjusted for me?', answer: 'Tell us about your interests, pace, accommodation preferences and any accessibility needs. We will discuss suitable arrangements for your chosen journey.' },
          { question: 'Does a reservation request confirm my booking?', answer: 'A request starts a conversation. Your booking is confirmed only after the team has checked availability and you have completed the agreed confirmation steps.' },
        ]} /></div>
      </div>
      <aside className="booking-card"><span className="eyebrow">LET’S MAKE IT YOURS</span><h3>{tour.duration} of discovery.</h3><p>{tour.sample ? 'A sample programme, adapted to your interests and access needs.' : 'A personal journey, tailored to your pace and preferences.'}</p><dl><div><dt>Departure</dt><dd>Kigali</dd></div><div><dt>Travel style</dt><dd>{style}</dd></div><div><dt>Price</dt><dd>Personal quotation</dd></div></dl><Link href={enquiry} className="button">Plan this journey <ArrowUpRight size={18} /></Link><Link href={`/plan?tour=${tour.slug}&mode=reservation`} className="button outline">Request a reservation</Link>{tour.bookingPortal && <a className="group-portal-link" href={tour.bookingPortal} target="_blank" rel="noreferrer">Have a group code? Open the existing portal <ArrowUpRight size={15} /></a>}<small>Dates are subject to confirmation. No payment is taken at this stage.</small><a href="tel:+250788320805">Prefer to talk? +250 788 320 805</a></aside>
    </section>
    <section className="section related"><span className="eyebrow">KEEP EXPLORING</span><h2>Another trail to follow.</h2><div className="tour-grid">{related.map(item => <TourCard key={item.slug} tour={item} />)}</div></section>
    <div className="mobile-journey-bar"><div><span>{tour.duration} · {tour.sample ? 'Sample programme' : 'Personal journey'}</span><strong>Made for you.</strong></div><Link className="button" href={enquiry}>Plan this journey <ArrowUpRight size={18} /></Link></div>
  </>;
}
