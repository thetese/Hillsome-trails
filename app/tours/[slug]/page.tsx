import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Clock, Check, Users } from 'lucide-react';
import { tours } from '@/lib/tours';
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
  return <>
    <section className="tour-hero"><Image src={`/images/${tour.image}`} alt={tour.place} fill priority sizes="100vw" /><div className="hero-shade" /><div><Link href="/tours" className="breadcrumb">Our journeys / {tour.category}</Link><h1>{tour.title}</h1><p><MapPin size={18} />{tour.place}<span>·</span><Clock size={18} />{tour.duration}</p></div></section>
    <div className="journey-facts"><div><Clock size={21} /><span>Time to explore<strong>{tour.duration}</strong></span></div><div><MapPin size={21} /><span>Starting point<strong>Kigali, Rwanda</strong></span></div><div><Users size={21} /><span>Your experience<strong>Private & tailor-made</strong></span></div></div>
    <section className="section tour-detail">
      <div>
        <span className="eyebrow">A JOURNEY TO REMEMBER</span><h2>{tour.description}</h2><p>{tour.summary}</p>
        <h3>What makes it special</h3><ul className="highlights">{tour.highlights.map(item => <li key={item}><Check size={18} />{item}</li>)}</ul>
        <div className="itinerary-heading"><span className="eyebrow">THE TRAIL AHEAD</span><h3>Your journey, at a glance</h3><p>A suggested outline, ready to make your own.</p></div>
        <ol className="journey-timeline">{tour.itinerary.map((item, index) => <li key={item}><span className="timeline-number">{String(index + 1).padStart(2, '0')}</span><div><h4>{tour.days === 1 ? ['The beginning', 'The experience', 'The return'][index] : `Chapter ${index + 1}`}</h4><p>{item}</p></div></li>)}</ol>
        <div className="note"><strong>Good to know</strong><p>Your guide will confirm the itinerary, inclusions, accommodation, permits and price in your personalised quotation. Wildlife sightings are never guaranteed.</p></div>
        <div className="journey-questions"><h3>Before we set off</h3><FAQ items={[
          { question: 'What is included in my journey?', answer: 'The team will confirm transport, guiding, meals, accommodation, permits and any optional activities in your quotation. Review the agreed inclusions before confirming.' },
          { question: 'Can this journey be adjusted for me?', answer: 'Tell us about your interests, pace, accommodation preferences and any accessibility needs. We will discuss suitable arrangements for your chosen journey.' },
          { question: 'Does a reservation request confirm my booking?', answer: 'A request starts a conversation. Your booking is confirmed only after the team has checked availability and you have completed the agreed confirmation steps.' },
        ]} /></div>
      </div>
      <aside className="booking-card"><span className="eyebrow">LET’S MAKE IT YOURS</span><h3>{tour.duration} of discovery.</h3><p>A private journey, tailored to your pace and preferences.</p><dl><div><dt>Departure</dt><dd>Kigali</dd></div><div><dt>Travel style</dt><dd>Private / tailor-made</dd></div><div><dt>Price</dt><dd>Personal quotation</dd></div></dl><Link href={enquiry} className="button">Plan this journey <ArrowUpRight size={18} /></Link><Link href={`/plan?tour=${tour.slug}&mode=reservation`} className="button outline">Request a reservation</Link><small>Dates are subject to confirmation. No payment is taken at this stage.</small><a href="tel:+250788320805">Prefer to talk? +250 788 320 805</a></aside>
    </section>
    <section className="section related"><span className="eyebrow">KEEP EXPLORING</span><h2>Another trail to follow.</h2><div className="tour-grid">{tours.filter(item => item.slug !== slug).slice(0, 3).map(item => <TourCard key={item.slug} tour={item} />)}</div></section>
    <div className="mobile-journey-bar"><div><span>{tour.duration} · Private journey</span><strong>Made for you.</strong></div><Link className="button" href={enquiry}>Plan this journey <ArrowUpRight size={18} /></Link></div>
  </>;
}
