import Image from 'next/image';
import Link from 'next/link';
import { Compass, Clock, Users, ArrowUpRight } from 'lucide-react';
import { TourBrowser } from '@/components/tour-browser';
import { CTA } from '@/components/ui';
import { FAQ } from '@/components/faq';
import { tours, tourSummary } from '@/lib/tours';

export const metadata = { title: 'Our journeys', description: 'Find a private Rwanda journey: gorilla encounters, wildlife safaris, Kigali discoveries and longer adventures.' };

export default async function Page({ searchParams }: { searchParams: Promise<{ collection?: string }> }) {
  const { collection } = await searchParams;
  return <>
    <section className="editorial-intro">
      <div className="editorial-copy"><span className="eyebrow">PRIVATE JOURNEYS. PERSONAL CONNECTIONS.</span><h1>Find your own<br /><em>Rwanda.</em></h1><p>A day, a week, or a little longer. Follow your curiosity, and let us shape the journey around you.</p><a href="#all-journeys" className="text-link">Explore our journeys <Compass size={18} /></a></div>
      <div className="editorial-photo"><Image src="/images/Bisate-Lodge_45.webp" alt="Mountain gorilla and infant in Rwanda’s forest" fill priority sizes="(max-width: 700px) 100vw, 50vw" /><span className="image-caption">A CLOSER CONNECTION TO THE WILD</span></div>
    </section>
    <div className="promise"><span><Compass /> Led by local knowledge</span><span><Users /> Private & personal</span><span><Clock /> At your own pace</span></div>
    <section className="section catalogue-section" id="all-journeys"><div className="catalogue-heading"><div><span className="eyebrow">THE COMPLETE COLLECTION</span><h2>{tours.length} ways to find your trail.</h2><p>Day tours, longer adventures, luxury stays and inclusive sample programmes.</p></div><Link className="text-link" href="/accessible-travel">Explore accessible travel <ArrowUpRight size={18} /></Link></div><TourBrowser key={collection || 'all'} initialCollection={collection} journeys={tours.map(tourSummary)} /></section>
    <section className="section faq-section"><div><span className="eyebrow">BEFORE YOU GO</span><h2>A few things<br />you may be <em>wondering.</em></h2><p>Every journey starts with a conversation. Here are the answers to a few of the first questions.</p></div><FAQ items={[
      { question: 'Can I customise an itinerary?', answer: 'Yes. These journeys are starting points. Tell us your interests, pace, dates and accommodation preferences, and our team will prepare a personal proposal.' },
      { question: 'How do I reserve my dates?', answer: 'Choose a journey and request a reservation. The team will check dates, permits and arrangements, then send a quotation and the steps needed to confirm your booking.' },
      { question: 'Are prices and permits included?', answer: 'Your quotation will clearly set out the price and agreed inclusions. Ask the team to confirm permits, transfers, accommodation and any optional activities before booking.' },
      { question: 'Can you discuss accessible travel?', answer: 'Share your mobility, transport or accommodation requirements. The team will discuss suitable arrangements and confirm what is possible for your chosen itinerary.' },
    ]} /></section>
    <CTA />
  </>;
}
