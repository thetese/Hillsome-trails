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
  return localizeMetadata({ title: 'Rwanda Gorilla Trekking, Safaris & Hotels', description: 'Plan Rwanda gorilla trekking, Akagera Big Five safaris, lodges and hotels, private guides and airport transfers with Hillsome Trails, your local team in Kigali.' }, language,'/services');
}

export default function ServicesPage() {
  return <>
    <section className="editorial-intro services-intro">
      <div className="editorial-copy"><span className="eyebrow"><Text>WHAT WE OFFER</Text></span><h1><Text>Rwanda travel services.</Text><br /><em><Text>Planned with local care.</Text></em></h1><p><Text>From gorilla trekking and Big Five safaris to lodges, hotels and airport transfers, our Kigali-based team helps you plan your Rwanda holiday with confidence.</Text></p><p><Text>Our guides can assist you in both English and French. Tell us your preferred language when enquiring so we can confirm availability for your dates.</Text></p><a href="#services" className="text-link"><Text>Get to know our services</Text><ArrowUpRight size={18} /></a></div>
      <div className="editorial-photo"><Image src="/images/hillsome-safari-vehicles-savannah.webp" alt="Hillsome Trails safari vehicles on an open savannah track" fill priority sizes="(max-width:700px) 100vw, 50vw" /><span className="image-caption"><Text>LOCALLY ROOTED. PERSONALLY CRAFTED.</Text></span></div>
    </section>
    <ServiceOverview full />
    <section className="section service-process">
      <div className="section-heading"><div><span className="eyebrow"><Text>LET’S BUILD IT TOGETHER</Text></span><h2><Text>A conversation first.</Text><br /><em><Text>A journey that fits.</Text></em></h2></div><p><Text>You can start with a destination, an experience or simply a question. We will help you work out the next step.</Text></p></div>
      <ol className="service-process-grid">
        <li><span>01</span><h3><Text>Tell us what matters</Text></h3><p><Text>Share your interests, dates, group, preferred comfort and any access needs.</Text></p></li>
        <li><span>02</span><h3><Text>Shape the details together</Text></h3><p><Text>Discuss your Rwanda tour, daily pace, private guides, airport transfers, lodges and hotels, gorilla trekking permits and safari activities.</Text></p></li>
        <li><span>03</span><h3><Text>Review before confirming</Text></h3><p><Text>Receive a personal proposal with clear inclusions and the steps needed to confirm your arrangements.</Text></p></li>
      </ol><Link className="text-link" href="/rwanda"><Text>Get to know Rwanda first</Text><ArrowUpRight size={18} /></Link>
    </section>
    <section className="section faq-section"><div><span className="eyebrow"><Text>BEFORE WE PLAN</Text></span><h2><Text>Your questions, welcome.</Text></h2><p><Text>Start here, or speak directly with our local team.</Text></p></div><FAQ items={[
      { question: 'Do I need to choose an itinerary first?', answer: 'No. Tell us the places or experiences that interest you, your available time and your preferences. The published journeys are starting points, and Hillsome Trails team can discuss a personal route.' },
      { question: 'Can you coordinate transport and accommodation?', answer: 'Yes. Guiding, transport, hotel or airport pick-ups and suitable stays can be discussed as part of your journey. The agreed arrangements and inclusions are set out in your personal quotation.' },
      { question: 'Can I request accessible arrangements?', answer: 'Share mobility, sensory or communication requirements early. Hillsome Trails team will discuss suitable transport, accommodation, pacing and support, and confirm what is possible for your chosen activities.' },
      { question: 'Does sending an enquiry confirm a booking?', answer: 'An enquiry begins a conversation. Hillsome Trails team checks availability and sends the agreed proposal and confirmation steps before a booking is confirmed.' },
    ]} /></section>
    <section className="section centered"><h2><Text>Plan the budget as well as the route.</Text></h2><p><Text>Explore official permit and park fees, then ask for a complete quotation around your budget.</Text></p><Link className="button outline" href="/pricing"><Text>Budgets & park fees</Text><ArrowUpRight size={18}/></Link></section><CTA />
  </>;
}
