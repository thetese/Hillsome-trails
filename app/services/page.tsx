import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Image from '@/components/localized-image';
import { Text } from '@/components/language';
import { ServiceOverview } from '@/components/discovery';
import { CTA } from '@/components/ui';
import { FAQ } from '@/components/faq';
import { localizeMetadata } from '@/lib/i18n/metadata';
import { getLanguagePreference } from '@/lib/i18n/server';

export async function generateMetadata() {
  const { language } = await getLanguagePreference();
  return localizeMetadata({ title: 'Our services', description: 'Private Rwanda journeys, local guiding, transport, stays, park planning and inclusive travel with Hillsome Trails.' }, language);
}

export default function ServicesPage() {
  return <>
    <section className="editorial-intro services-intro">
      <div className="editorial-copy"><span className="eyebrow"><Text>WHAT WE OFFER</Text></span><h1><Text>Your Rwanda.</Text><br /><em><Text>Our local care.</Text></em></h1><p><Text>From your first idea to the final details, our local team helps you plan a personal Rwanda experience with confidence.</Text></p><a href="#services" className="text-link"><Text>Get to know our services</Text><ArrowUpRight size={18} /></a></div>
      <div className="editorial-photo"><Image src="/images/rwanda-hills.webp" alt="A road leading towards Rwanda’s volcanic mountains" fill priority sizes="(max-width:700px) 100vw, 50vw" /><span className="image-caption"><Text>LOCALLY ROOTED. PERSONALLY CRAFTED.</Text></span></div>
    </section>
    <ServiceOverview full />
    <section className="section service-process">
      <div className="section-heading"><div><span className="eyebrow"><Text>LET’S BUILD IT TOGETHER</Text></span><h2><Text>A conversation first.</Text><br /><em><Text>A journey that fits.</Text></em></h2></div><p><Text>You can start with a destination, an experience or simply a question. We will help you work out the next step.</Text></p></div>
      <ol className="service-process-grid">
        <li><span>01</span><h3><Text>Tell us what matters</Text></h3><p><Text>Share your interests, dates, group, preferred comfort and any access needs.</Text></p></li>
        <li><span>02</span><h3><Text>Shape the details together</Text></h3><p><Text>Discuss your route, daily pace, guides, transport, stays and park experiences.</Text></p></li>
        <li><span>03</span><h3><Text>Review before confirming</Text></h3><p><Text>Receive a personal proposal with clear inclusions and the steps needed to confirm your arrangements.</Text></p></li>
      </ol><Link className="text-link" href="/rwanda"><Text>Get to know Rwanda first</Text><ArrowUpRight size={18} /></Link>
    </section>
    <section className="section faq-section"><div><span className="eyebrow"><Text>BEFORE WE PLAN</Text></span><h2><Text>Your questions, welcome.</Text></h2><p><Text>Start here, or speak directly with our local team.</Text></p></div><FAQ items={[
      { question: 'Do I need to choose an itinerary first?', answer: 'No. Tell us the places or experiences that interest you, your available time and your preferences. The published journeys are starting points, and the team can discuss a personal route.' },
      { question: 'Can you coordinate transport and accommodation?', answer: 'Yes. Guiding, transport, hotel or airport pick-ups and suitable stays can be discussed as part of your journey. The agreed arrangements and inclusions are set out in your personal quotation.' },
      { question: 'Can I request accessible arrangements?', answer: 'Share mobility, sensory or communication requirements early. The team will discuss suitable transport, accommodation, pacing and support, and confirm what is possible for your chosen activities.' },
      { question: 'Does sending an enquiry confirm a booking?', answer: 'An enquiry begins a conversation. The team checks availability and sends the agreed proposal and confirmation steps before a booking is confirmed.' },
    ]} /></section>
    <CTA />
  </>;
}
