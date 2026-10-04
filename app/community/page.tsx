import Image from 'next/image';
import Link from 'next/link';
import { Heart, Users, Leaf, GraduationCap, ArrowUpRight } from 'lucide-react';
import { communityAreas } from '@/lib/community';
import { FAQ } from '@/components/faq';

export const metadata = { title: 'Community & Giving', description: 'Discover Hillsome Trails’ Seeds of Love community programme and enquire about education, inclusive livelihoods, teen mothers and family food security.' };
const icons = { education: GraduationCap, people: Users, heart: Heart, leaf: Leaf };

export default function Page() {
  return <>
    <section className="community-hero">
      <Image src="/images/community-landscape.webp" alt="Rwandan landscape at the foot of the volcanic mountains" fill priority sizes="100vw" />
      <div className="hero-shade" />
      <div className="community-hero-copy"><span className="eyebrow">COMMUNITY & GIVING</span><h1>The journey goes<br /><em>further together.</em></h1><p>Our home. Our neighbours. A shared future.</p><a className="button cream" href="#seeds-of-love">Discover Seeds of Love <ArrowUpRight size={18} /></a></div>
    </section>
    <section className="section community-program" id="seeds-of-love">
      <div className="section-heading"><div><span className="eyebrow">SEEDS OF LOVE</span><h2>Small beginnings.<br />Lasting <em>possibility.</em></h2></div><p>Hillsome Trails’ community programme brings together support for education, inclusive livelihoods and family wellbeing. Start with an area that matters to you.</p></div>
      <div className="impact-grid">{communityAreas.map((area, index) => {
        const Icon = icons[area.icon];
        return <article className="impact-card" key={area.id}><div className="impact-top"><Icon size={29} strokeWidth={1.4} /><span>0{index + 1}</span></div><h3>{area.title}</h3><p>{area.text}</p><Link className="text-link" href={`/plan?interest=community&focus=${area.id}`}>Discuss this area <ArrowUpRight size={17} /></Link></article>;
      })}</div>
    </section>
    <section className="community-invitation"><div><span className="eyebrow">A PLACE FOR YOUR IDEAS</span><h2>Bring your care.<br />Let’s find its <em>place.</em></h2></div><div><p>Travellers, organisations and friends of Rwanda: tell us how you would like to get involved. Our team will discuss current needs, suitable support and the arrangements with you.</p><Link className="button" href="/plan?interest=community&focus=partnership">Start a community conversation <ArrowUpRight size={18} /></Link><p className="fine-print">Contributions are arranged directly with the team. Online donations are not available.</p></div></section>
    <section className="section community-next"><span className="eyebrow">FROM AN IDEA TO INVOLVEMENT</span><h2>Start with understanding.</h2><ol className="participation-steps"><li><h3>Choose a focus</h3><p>Tell us which area interests you and the kind of support you have in mind.</p></li><li><h3>Discuss current needs</h3><p>Ask the team about the initiative, intended recipients, practical arrangements and suitable ways to participate.</p></li><li><h3>Agree the next step</h3><p>Confirm responsibilities and how any contribution will be used before making a commitment.</p></li></ol></section>
    <section className="section faq-section"><div><span className="eyebrow">THOUGHTFUL PARTICIPATION</span><h2>Care, with<br /><em>clarity.</em></h2><p>Ask questions. Understand the initiative. Agree how your involvement will work before making a commitment.</p></div><FAQ items={[
      { question: 'How can I support an initiative?', answer: 'Select an area above or start a community conversation. The team can discuss current priorities and the form of support before any contribution is arranged.' },
      { question: 'Can my organisation partner with Hillsome Trails?', answer: 'Use the partnership enquiry to introduce your organisation and your proposal. Include the kind of support you have in mind and any questions you would like to discuss.' },
      { question: 'Can I make a donation on this website?', answer: 'There is no online donation checkout. Contact the team to confirm the initiative, recipient and contribution arrangements directly.' },
    ]} /></section>
  </>;
}
