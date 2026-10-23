import { localizeMetadata } from '@/lib/i18n/metadata';
import { getLanguagePreference } from '@/lib/i18n/server';

import { Text } from '@/components/language';
import Image from '@/components/localized-image';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { tours } from '@/lib/tours';
import { TourCard } from '@/components/ui';
import { FAQ } from '@/components/faq';

export async function generateMetadata() { const {language} = await getLanguagePreference(); return localizeMetadata({ title: 'Accessible travel', description: 'Explore four inclusive Rwanda sample programmes, with personal pacing, access arrangements and interpretation discussed before travel.' },language,'/accessible-travel'); }

export default function AccessibleTravel() {
  return <>
    <section className="editorial-intro"><div className="editorial-copy"><span className="eyebrow"><Text>{"RWANDA WITHOUT LIMITS"}</Text></span><h1><Text>{"More possibilities."}</Text><br /><em><Text>{"Your own pace."}</Text></em></h1><p><Text>{"Culture, nature, learning and connection. Let’s discuss the arrangements that make a Rwanda journey work for you."}</Text></p><a href="#inclusive-programmes" className="text-link"><Text>{"Explore the sample programmes "}</Text><ArrowUpRight size={18} /></a></div><div className="editorial-photo"><Image src="/images/lake-kivu.webp" alt="Peaceful lake and island scenery on Lake Kivu" fill priority sizes="(max-width:700px) 100vw, 50vw" /><span className="image-caption"><Text>{"A PERSONAL WAY TO EXPERIENCE RWANDA"}</Text></span></div></section>
    <section className="section accessibility-intro"><div><span className="eyebrow"><Text>{"PLANNED TOGETHER"}</Text></span><h2><Text>{"Tell us what makes"}</Text><br /><Text>{"travel "}</Text><em><Text>{"comfortable for you."}</Text></em></h2><p><Text>{"These four programmes are starting points from our inclusive travel collection. Each is adapted to your group’s objectives, preferred pace and access requirements."}</Text></p></div><div><h3><Text>{"Arrangements to discuss"}</Text></h3><ul className="highlights">{<Text>{['Suitable transport, accommodation and site access', 'Sign language interpretation where required', 'Flexible activity choices and rest time', 'Support for family, caregiver, school and organisation groups'].map(item => <li key={item}><Check size={18} />{<Text>{item}</Text>}</li>)}</Text>}</ul><p><Text>{"Share your mobility, sensory, communication and dietary requirements. Our team will confirm specific arrangements and activity suitability before you book."}</Text></p></div></section>
    <section className="section inclusive-programmes" id="inclusive-programmes"><div className="section-heading"><div><span className="eyebrow"><Text>{"FOUR WAYS TO CONNECT"}</Text></span><h2><Text>{"A starting point."}</Text><br /><Text>{"A journey "}</Text><em><Text>{"made yours."}</Text></em></h2></div><p><Text>{"Sample lengths range from three to seven days. Your daily programme is agreed with Hillsome Trails team."}</Text></p></div><div className="tour-grid">{<Text>{tours.filter(tour => tour.collection === 'accessible').map(tour => <TourCard key={tour.slug} tour={tour} />)}</Text>}</div></section>
    <section className="section faq-section"><div><span className="eyebrow"><Text>{"A PERSONAL CONVERSATION"}</Text></span><h2><Text>{"Plan with"}</Text><br /><em><Text>{"confidence."}</Text></em></h2><Link className="button" href="/plan?tour=accessible-cultural-connection"><Text>{"Discuss my requirements "}</Text><ArrowUpRight size={18} /></Link></div><FAQ items={[
      { question: 'Are these fixed daily itineraries?', answer: 'No. They are published sample programmes. We will agree your activities, timing, transport and accommodation after discussing your requirements.' },
      { question: 'Can you arrange sign language interpretation?', answer: 'Tell Hillsome Trails team which language and communication support you need. Interpretation and guide availability must be confirmed for your dates.' },
      { question: 'Are all activities suitable for every traveller?', answer: 'Suitability depends on the activity, site access and individual requirements. Hillsome Trails team will discuss appropriate choices before you confirm.' },
    ]} /></section>
  </>;
}
