import { localizeMetadata } from '@/lib/i18n/metadata';
import { getLanguagePreference } from '@/lib/i18n/server';

import { Text } from '@/components/language';
import Image from '@/components/localized-image';
import Link from 'next/link';
import { Compass, Clock, Users, ArrowUpRight } from 'lucide-react';
import { TourBrowser } from '@/components/tour-browser';
import { CTA } from '@/components/ui';
import { FAQ } from '@/components/faq';
import { tours, tourSummary } from '@/lib/tours';

export async function generateMetadata() { const {language} = await getLanguagePreference(); return localizeMetadata({ title: 'Our journeys', description: 'Find a private Rwanda journey: gorilla encounters, wildlife safaris, Kigali discoveries and longer adventures.' },language,'/tours'); }

export default async function Page({ searchParams }: { searchParams: Promise<{ collection?: string }> }) {
  const { collection } = await searchParams;
  return <>
    <section className="editorial-intro">
      <div className="editorial-copy"><span className="eyebrow"><Text>{"PRIVATE JOURNEYS. PERSONAL CONNECTIONS."}</Text></span><h1><Text>{"Find your own"}</Text><br /><em><Text>{"Rwanda."}</Text></em></h1><p><Text>{"A day, a week, or a little longer. Follow your curiosity, and let us shape the journey around you."}</Text></p><a href="#all-journeys" className="text-link"><Text>{"Explore our journeys "}</Text><Compass size={18} /></a></div>
      <div className="editorial-photo"><Image src="/images/Bisate-Lodge_45.webp" alt="Mountain gorilla and infant in Rwanda’s forest" fill priority sizes="(max-width: 700px) 100vw, 50vw" /><span className="image-caption"><Text>{"A CLOSER CONNECTION TO THE WILD"}</Text></span></div>
    </section>
    <div className="promise"><span><Compass /><Text>{" Led by local knowledge"}</Text></span><span><Users /><Text>{" Private & personal"}</Text></span><span><Clock /><Text>{" At your own pace"}</Text></span></div>
    <section className="section catalogue-section" id="all-journeys"><div className="catalogue-heading"><div><span className="eyebrow"><Text>{"THE COMPLETE COLLECTION"}</Text></span><h2>{<Text>{tours.length}</Text>}<Text>{" ways to find your trail."}</Text></h2><p><Text>{"Day tours, longer adventures, luxury stays and inclusive sample programmes."}</Text></p></div><Link className="text-link" href="/accessible-travel"><Text>{"Explore accessible travel "}</Text><ArrowUpRight size={18} /></Link></div><TourBrowser key={collection || 'all'} initialCollection={collection} journeys={tours.map(tourSummary)} /></section>
    <section className="section faq-section"><div><span className="eyebrow"><Text>{"BEFORE YOU GO"}</Text></span><h2><Text>{"A few things"}</Text><br /><Text>{"you may be "}</Text><em><Text>{"wondering."}</Text></em></h2><p><Text>{"Every journey starts with a conversation. Here are the answers to a few of the first questions."}</Text></p></div><FAQ items={[
      { question: 'Can I customise an itinerary?', answer: 'Yes. These journeys are starting points. Tell us your interests, pace, dates and accommodation preferences, and our team will prepare a personal proposal.' },
      { question: 'How do I reserve my dates?', answer: 'Choose a journey and request a reservation. Hillsome Trails team will check dates, permits and arrangements, then send a quotation and the steps needed to confirm your booking.' },
      { question: 'Are prices and permits included?', answer: 'Your quotation will clearly set out the price and agreed inclusions. Ask Hillsome Trails team to confirm permits, transfers, accommodation and any optional activities before booking.' },
      { question: 'Can you discuss accessible travel?', answer: 'Share your mobility, transport or accommodation requirements. Hillsome Trails team will discuss suitable arrangements and confirm what is possible for your chosen itinerary.' },
    ]} /></section>
    <CTA />
  </>;
}
