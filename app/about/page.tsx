import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Image from '@/components/localized-image';
import { Text } from '@/components/language';
import { TourismMembership } from '@/components/tourism-membership';
import { CTA } from '@/components/ui';
import { localizeMetadata } from '@/lib/i18n/metadata';
import { getLanguagePreference } from '@/lib/i18n/server';
import styles from './about.module.css';

const guides = [
  {
    name: 'Jean Claude Rutayisire', image: 'claude', role: 'SAFARI GUIDE · 15+ YEARS',
    biography: 'Claude is a wildlife guide and tourism entrepreneur with over 15 years in Rwanda’s tourism sector. His work brings together safaris, birdwatching, cultural visits and community connections.',
  },
  {
    name: 'Joana Umwiza', image: 'joana', role: 'SAFARI GUIDE · 8+ YEARS',
    biography: 'Joana brings over 8 years of Rwanda tourism experience, with a background in guiding, nature interpretation and community development. She helps connect travellers with Rwanda’s wildlife, culture and natural heritage.',
  },
  {
    name: 'Jovia Murungi', image: 'guide-jovia', role: 'SAFARI & DRIVER GUIDE',
    biography: 'Jovia is a freelance driver guide with a background in wildlife tourism and guest management. Her experience includes group itineraries, field guiding, birdwatching, herpetology and first aid. She brings energy, flexibility and a warm welcome to journeys across Rwanda.',
  },
  {
    name: 'Fabrice Mutabazi', image: 'guide-fabrice', role: 'SAFARI GUIDE · 14+ YEARS',
    biography: 'Fabrice has over 14 years of guiding experience across Rwanda, Uganda, Kenya and Tanzania. His specialities include wildlife safaris, gorilla and chimpanzee trekking, and cultural tours. His calm approach and storytelling have accompanied individual travellers, NGOs and documentary teams.',
  },
  {
    name: 'Jean Baptist Ntirenganya', image: 'guide-baptiste', role: 'SAFARI GUIDE · 7+ YEARS',
    biography: 'Baptiste has over 7 years of guiding experience in Rwanda and Uganda. He leads wildlife safaris, historical and cultural tours, and birdwatching outings, combining knowledge of local ecosystems with warm hospitality and attentive service.',
  },
  {
    name: 'Yvette Mukamanzi', image: 'guide-yvette', role: 'SAFARI GUIDE & OFFICE SUPPORT',
    biography: 'Yvette combines guiding, customer service and office support, with experience in Rwanda and Belgium. She holds a degree in Travel and Tourism Management and certification from the Rwanda Safari Guides Association. Her calm, friendly approach helps guests feel welcome and well informed.',
  },
  {
    name: 'Muhozi Keneth', image: 'guide-keneth', role: 'SIGN LANGUAGE GUIDE',
    biography: 'Keneth is a trained sign language guide with a background in tourism and inclusive guiding. He works with deaf and hard-of-hearing travellers, connecting them with Rwanda’s wildlife, nature and cultural stories through accessible communication.',
  },
  {
    name: 'Marius Rukundo', image: 'guide-marius', role: 'LICENSED SAFARI GUIDE',
    biography: 'Marius guides wildlife, cultural and scenic journeys across Rwanda. His training includes first aid through the Rwanda Red Cross, guiding and nature interpretation. He holds a degree in Software Engineering and is a member of the Rwanda Safari Guides Association.',
  },
  {
    name: 'Ilice Umuhoza', image: 'guide-ilice', role: 'LICENSED SAFARI GUIDE',
    biography: 'Ilice is a professional, licensed safari guide on the Hillsome Trails team. Speak with our team to plan your journey and discuss guiding arrangements.',
  },
];

export async function generateMetadata() {
  const { language } = await getLanguagePreference();
  return localizeMetadata({
    title: 'Our story',
    description: 'Meet Hillsome Trails, a Kigali-based team creating personal Rwanda journeys around your interests, pace and comfort.',
  }, language, '/about');
}

export default function Page() {
  return <>
    <section className="page-intro">
      <span className="eyebrow"><Text>YOUR LOCAL CONNECTION</Text></span>
      <h1><Text>Rwanda is our home.</Text><br /><Text>Let us </Text><em><Text>share it.</Text></em></h1>
      <p><Text>Personal journeys, shaped by local knowledge and a love for the places we know.</Text></p>
    </section>
    <section className="story-split">
      <div className="story-image"><Image src="/images/hillsome-travellers-safari.webp" alt="Two travellers standing between Hillsome Trails safari vehicles" fill sizes="(max-width:700px) 100vw, 50vw" /></div>
      <div className="story-content">
        <span className="eyebrow"><Text>MEET HILLSOME TRAILS</Text></span>
        <h2><Text>Guided by people.</Text><br /><Text>Inspired by place.</Text></h2>
        <p><Text>Founded by Joana Umwiza and Jean Claude Rutayisire, Hillsome Trails grew from a shared love of Rwanda and years of work as guides, tour operators and tourism consultants. Their local knowledge shapes a company rooted in authenticity, quality and purpose.</Text></p>
        <p><Text>Based in Kigali, we create safe, comfortable day trips and multi-day journeys through Rwanda’s wildlife, landscapes and culture. Each itinerary is thoughtfully planned around your interests, pace and comfort.</Text></p>
        <Link className="text-link" href="/plan"><Text>Tell us about your dream journey </Text><ArrowUpRight size={18} /></Link>
      </div>
    </section>
    <section className="section" aria-labelledby="about-purpose">
      <div className="section-heading"><div><span className="eyebrow"><Text>TRAVEL WITH PURPOSE</Text></span><h2 id="about-purpose"><Text>Care for the places.</Text><br /><em><Text>Care for the people.</Text></em></h2></div><p><Text>Conservation, community empowerment and inclusive travel are part of the Hillsome Trails story.</Text></p></div>
      <div className={styles.values}>
        <article><h3><Text>Conservation</Text></h3><p><Text>Our love of Rwanda’s wildlife and natural heritage guides how we share it. We work with communities and conservation stakeholders to promote responsible tourism.</Text></p></article>
        <article><h3><Text>Community empowerment</Text></h3><p><Text>We support artisans with disabilities, young mothers and children from disadvantaged backgrounds, connecting tourism with education, skills and livelihoods.</Text></p></article>
        <article><h3><Text>Inclusive journeys</Text></h3><p><Text>Sign language guiding helps deaf and hard-of-hearing travellers connect with Rwanda. Tell us about your access needs so we can discuss suitable arrangements.</Text></p><Link className="text-link" href="/accessible-travel"><Text>Explore accessible travel</Text><ArrowUpRight size={18} /></Link></article>
      </div>
      <div className={styles.commitment}>
        <div className={styles.percentage}><strong>10%</strong><span><Text>OF OUR REVENUE</Text></span></div>
        <div><h3><Text>Reinvested in our communities.</Text></h3><p><Text>We reinvest ten percent of our revenue in community development initiatives. Your journey helps support a more inclusive, sustainable future for the people who call Rwanda home.</Text></p><Link className="text-link" href="/community"><Text>Discover our Community Impact</Text><ArrowUpRight size={18} /></Link></div>
      </div>
    </section>
    <section className="section team-section" id="guides" aria-labelledby="guides-title">
      <div className="section-heading"><div><span className="eyebrow"><Text>MEET YOUR LOCAL GUIDES</Text></span><h2 id="guides-title"><Text>The people who know the trail.</Text></h2></div><p><Text>Guiding experience, local knowledge and a personal welcome.</Text></p></div>
      <div className={styles.teamGrid}>
        {guides.map(guide => <article key={guide.name} className={styles.guide}>
          <div className={styles.portrait}><Image src={`/images/${guide.image}.webp`} alt={guide.name} fill sizes="(max-width:700px) 100vw, (max-width:1000px) 45vw, 30vw" /></div>
          <span className="eyebrow"><Text>{guide.role}</Text></span>
          <h3>{guide.name}</h3>
          <p><Text>{guide.biography}</Text></p>
        </article>)}
      </div>
      <div className="resource-links"><Link href="/contact#callback"><Text>Request a callback</Text></Link><Link href="/plan"><Text>Plan with our team</Text></Link></div>
    </section>
    <section className="section centered"><span className="eyebrow"><Text>A JOURNEY AROUND YOU</Text></span><h2><Text>Room for every kind</Text><br /><Text>of </Text><em><Text>traveller.</Text></em></h2><p><Text>Couples, families, solo travellers and private groups. Speak with our team about your needs, including accessible travel, and we’ll discuss suitable arrangements before you book.</Text></p></section>
    <section className="section about-process"><span className="eyebrow"><Text>HOW WE PLAN WITH YOU</Text></span><h2><Text>A local conversation.</Text><br /><Text>A personal </Text><em><Text>route.</Text></em></h2><div className="participation-steps"><article><h3><Text>Listen first</Text></h3><p><Text>Your interests, dates, group and preferred pace shape the starting point.</Text></p></article><article><h3><Text>Connect the places</Text></h3><p><Text>We discuss routes across Kigali, Akagera, the volcanic mountains, Nyungwe and Lake Kivu.</Text></p></article><article><h3><Text>Agree the details</Text></h3><p><Text>Transport, guiding, accommodation, permits and suitable activities are set out in your personal proposal.</Text></p></article></div><Link className="text-link" href="/contact"><Text>Speak with our team </Text><ArrowUpRight size={18} /></Link></section>
    <section className="section"><TourismMembership /></section>
    <CTA />
  </>;
}
