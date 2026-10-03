import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { tours } from '@/lib/tours';
import { TourCard } from '@/components/ui';
import { FAQ } from '@/components/faq';

export const metadata = { title: 'Accessible travel', description: 'Explore four inclusive Rwanda sample programmes, with personal pacing, access arrangements and interpretation discussed before travel.' };

export default function AccessibleTravel() {
  return <>
    <section className="editorial-intro"><div className="editorial-copy"><span className="eyebrow">RWANDA WITHOUT LIMITS</span><h1>More possibilities.<br /><em>Your own pace.</em></h1><p>Culture, nature, learning and connection. Let’s discuss the arrangements that make a Rwanda journey work for you.</p><a href="#inclusive-programmes" className="text-link">Explore the sample programmes <ArrowUpRight size={18} /></a></div><div className="editorial-photo"><Image src="/images/lake-kivu.webp" alt="Peaceful lake and island scenery on Lake Kivu" fill priority sizes="(max-width:700px) 100vw, 50vw" /><span className="image-caption">A PERSONAL WAY TO EXPERIENCE RWANDA</span></div></section>
    <section className="section accessibility-intro"><div><span className="eyebrow">PLANNED TOGETHER</span><h2>Tell us what makes<br />travel <em>comfortable for you.</em></h2><p>These four programmes are starting points from our inclusive travel collection. Each is adapted to your group’s objectives, preferred pace and access requirements.</p></div><div><h3>Arrangements to discuss</h3><ul className="highlights">{['Suitable transport, accommodation and site access', 'Sign language interpretation where required', 'Flexible activity choices and rest time', 'Support for family, caregiver, school and organisation groups'].map(item => <li key={item}><Check size={18} />{item}</li>)}</ul><p>Share your mobility, sensory, communication and dietary requirements. Our team will confirm specific arrangements and activity suitability before you book.</p></div></section>
    <section className="section inclusive-programmes" id="inclusive-programmes"><div className="section-heading"><div><span className="eyebrow">FOUR WAYS TO CONNECT</span><h2>A starting point.<br />A journey <em>made yours.</em></h2></div><p>Sample lengths range from three to seven days. Your daily programme is agreed with the team.</p></div><div className="tour-grid">{tours.filter(tour => tour.collection === 'accessible').map(tour => <TourCard key={tour.slug} tour={tour} />)}</div></section>
    <section className="section faq-section"><div><span className="eyebrow">A PERSONAL CONVERSATION</span><h2>Plan with<br /><em>confidence.</em></h2><Link className="button" href="/plan?tour=accessible-cultural-connection">Discuss my requirements <ArrowUpRight size={18} /></Link></div><FAQ items={[
      { question: 'Are these fixed daily itineraries?', answer: 'No. They are published sample programmes. We will agree your activities, timing, transport and accommodation after discussing your requirements.' },
      { question: 'Can you arrange sign language interpretation?', answer: 'Tell the team which language and communication support you need. Interpretation and guide availability must be confirmed for your dates.' },
      { question: 'Are all activities suitable for every traveller?', answer: 'Suitability depends on the activity, site access and individual requirements. The team will discuss appropriate choices before you confirm.' },
    ]} /></section>
  </>;
}
