import Link from 'next/link';
import { ArrowUpRight, ArrowDown, Check, Compass, Heart, MapPin } from 'lucide-react';
import Image from '@/components/localized-image';
import { LocalizedTag } from '@/components/localized-elements';
import { Text } from '@/components/language';
import { DestinationGrid } from '@/components/discovery';
import { CTA } from '@/components/ui';
import { TravellerReviews } from '@/components/traveller-reviews';

const moments = [
  { title: 'A quiet encounter.', text: 'Pause in the mountain forest. Let the world become a little smaller, and the moment a little bigger.', image: 'Bisate-Lodge_45.webp', alt: 'Mountain gorilla and infant in Rwanda’s forest', href: '/rwanda/volcanoes', link: 'Meet the mountain world' },
  { title: 'A world of green.', text: 'Follow the forest into mist, birdsong and a different rhythm. There is always something more to notice.', image: 'nyungwe-forest.webp', alt: 'Mist above the green hills of Nyungwe rainforest', href: '/rwanda/nyungwe', link: 'Step into the forest' },
  { title: 'Room to breathe.', text: 'Watch the islands drift into view. Take the slower afternoon, the lakeside pause, the time you came away for.', image: 'kivu-shore.webp', alt: 'An island surrounded by the calm waters of Lake Kivu', href: '/rwanda/lake-kivu', link: 'Follow the lake shore' },
];

export default function Home() {
  return <>
    <section className="hero">
      <Image src="/images/hero.webp" alt="Mountain gorilla in Rwanda’s lush forest" fill priority sizes="100vw" />
      <div className="hero-shade" />
      <div className="hero-content"><span className="eyebrow"><Text>A THOUSAND HILLS. A WORLD OF STORIES.</Text></span><h1><Text>Rwanda, closer</Text><br /><Text>to the </Text><em><Text>heart.</Text></em></h1><p><Text>Extraordinary places. Genuine connections.</Text><br /><Text>Private journeys with the people who know Rwanda best.</Text></p><Link className="button cream" href="#services"><Text>Discover what we offer</Text><ArrowUpRight size={19} /></Link></div>
      <div className="hero-foot"><span><MapPin size={15} /><Text>Volcanoes National Park, Rwanda</Text></span><LocalizedTag as="a" href="#services" aria-label="Explore our services below"><ArrowDown size={20} /></LocalizedTag><span><Text>LOCALLY ROOTED. PERSONALLY CRAFTED.</Text></span></div>
    </section>
    <div className="promise"><span><Compass /><Text>Designed around you</Text></span><span><MapPin /><Text>Guided by local knowledge</Text></span><span><Heart /><Text>Travel with connection</Text></span></div>
    <section className="home-welcome" id="services">
      <div className="home-welcome-photos"><div className="home-welcome-landscape"><Image src="/images/rwanda-hills.webp" alt="A road leading towards Rwanda’s volcanic mountains" fill sizes="(max-width:700px) 100vw, 50vw" /></div><div className="home-welcome-detail"><Image src="/images/cultural-heritage.webp" alt="Rwandan cultural heritage" fill sizes="(max-width:700px) 44vw, 23vw" /></div><span className="image-caption"><Text>LANDSCAPES. PEOPLE. CONNECTION.</Text></span></div>
      <div className="home-welcome-copy"><span className="eyebrow"><Text>OUR SERVICES</Text></span><h2><Text>Come for the beauty.</Text><br /><em><Text>Stay for the connection.</Text></em></h2><p><Text>We’re a Rwandan team based in Kigali. We bring local knowledge and personal care to the places you have dreamed of seeing, and the people you have yet to meet.</Text></p><ul>{['Journeys designed around you','Private guiding & transport','Stays, permits & travel planning','Inclusive & accessible travel'].map(service => <li key={service}><Check size={17} aria-hidden="true" /><Text>{service}</Text></li>)}</ul><Link href="/services" className="text-link"><Text>Get to know our services</Text><ArrowUpRight size={18} /></Link></div>
    </section>
    <section className="section home-destinations" id="destinations">
      <div className="section-heading"><div><span className="eyebrow"><Text>GET TO KNOW RWANDA</Text></span><h2><Text>Let a place</Text><br /><em><Text>catch your imagination.</Text></em></h2></div><div><p><Text>Savannah mornings. Forest paths. Islands on the horizon. Open a guide and discover the Rwanda that speaks to you.</Text></p><Link className="text-link" href="/rwanda"><Text>Explore our destination guides</Text><ArrowUpRight size={18} /></Link></div></div><DestinationGrid compact />
    </section>
    <section className="home-moments" id="experiences">
      <div className="section home-moments-heading"><span className="eyebrow"><Text>THE FEELING OF BEING HERE</Text></span><h2><Text>Some moments</Text><br /><em><Text>stay with you.</Text></em></h2><p><Text>Follow what draws you in. We will help you discover it at your own pace.</Text></p></div>
      <div className="home-moment-grid">{moments.map(moment => <Link className="home-moment" href={moment.href} key={moment.href}><Image src={`/images/${moment.image}`} alt={moment.alt} fill sizes="(max-width:700px) 100vw, 33vw" /><div><h3><Text>{moment.title}</Text></h3><p><Text>{moment.text}</Text></p><span><Text>{moment.link}</Text><ArrowUpRight size={18} /></span></div></Link>)}</div>
    </section>
    <section className="story-split"><div className="story-image"><Image src="/images/StoryKast2.webp" alt="Kigali Convention Centre and the surrounding city" fill sizes="(max-width:700px) 100vw, 50vw" /><span className="image-caption"><Text>YOUR LOCAL CONNECTION</Text></span></div><div className="story-content"><span className="eyebrow"><Text>THE PEOPLE BEHIND YOUR JOURNEY</Text></span><h2><Text>A warm welcome.</Text><br /><em><Text>A local perspective.</Text></em></h2><p><Text>Rwanda is our home. Sharing it with you means knowing when to take the scenic road, where to pause, and how to make space for your interests.</Text></p><p><Text>Get to know the people who will help bring your Rwanda experience to life.</Text></p><Link className="text-link" href="/about"><Text>Meet the people behind your journey</Text><ArrowUpRight size={18} /></Link></div></section>
    <section className="home-community"><div className="home-community-photo"><Image src="/images/community-artisans.webp" alt="Basket weaving by Rwandan artisans" fill sizes="(max-width:700px) 100vw, 50vw" /></div><div className="home-community-copy"><span className="eyebrow"><Text>PEOPLE AT THE HEART OF THE JOURNEY</Text></span><h2><Text>The places we love.</Text><br /><Text>The people </Text><em><Text>we care for.</Text></em></h2><p><Text>Meaningful travel begins with respect for the people who make a place special. Explore our approach to community engagement and ways to get involved.</Text></p><Link className="button outline" href="/community"><Text>Community & Giving</Text><ArrowUpRight size={18} /></Link><small><Text>Rwandan basket weaving · context photograph, 2024</Text></small></div></section>
    <TravellerReviews />
    <CTA />
  </>;
}
