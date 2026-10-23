import Link from 'next/link';
import { ArrowUpRight, ArrowDown, Check, Compass, Heart, MapPin } from 'lucide-react';
import Image from '@/components/localized-image';
import { LocalizedTag } from '@/components/localized-elements';
import { Text } from '@/components/language';
import { DestinationGrid } from '@/components/discovery';
import { CTA, TourCard } from '@/components/ui';
import { QuickJourneyStart } from '@/components/quick-journey';
import { tours } from '@/lib/tours';
import { TrustBar, BookingSteps } from '@/components/travel-support';
import { TravellerReviews } from '@/components/traveller-reviews';
import { HeroVideo } from '@/components/hero-video';
import { launchArticles } from '@/lib/journal';

const moments = [
  { title: 'Gorilla trekking.', text: 'Meet Rwanda’s mountain gorillas on a ranger-led trek in Volcanoes National Park. A quiet forest encounter that stays with you.', image: 'Bisate-Lodge_45.webp', alt: 'Mountain gorilla and infant in Rwanda’s forest', href: '/rwanda/volcanoes', link: 'Explore gorilla trekking' },
  { title: 'Nyungwe forest walks.', text: 'Discover Nyungwe National Park through rainforest walks, chimpanzee trekking and the canopy walkway, at a pace suited to you.', image: 'nyungwe-forest.webp', alt: 'Mist above the green hills of Nyungwe rainforest', href: '/rwanda/nyungwe', link: 'Discover Nyungwe experiences' },
  { title: 'Lake Kivu escapes.', text: 'Enjoy Lake Kivu boat tours, green islands and lakeside hotels. Make room for a slower afternoon between Rwanda’s forests and mountains.', image: 'kivu-shore.webp', alt: 'An island surrounded by the calm waters of Lake Kivu', href: '/rwanda/lake-kivu', link: 'Explore Lake Kivu' },
];

const homeServices = [
  { title: 'Gorilla trekking in Rwanda', href: '/rwanda/volcanoes' },
  { title: 'Akagera Big Five safaris', href: '/rwanda/akagera' },
  { title: 'Chimpanzee trekking in Nyungwe', href: '/rwanda/nyungwe' },
  { title: 'Lake Kivu & Relaxation', href: '/rwanda/lake-kivu' },
  { title: 'Community, Culture & Heritage', href: '/rwanda/culture' },
  { title: 'Inclusive & accessible travel', href: '/accessible-travel' },
];

export default function Home() {
  return <>
    <section className="hero">
      <HeroVideo />
      <div className="hero-shade" />
      <div className="hero-content"><span className="eyebrow"><Text>A THOUSAND HILLS. A WORLD OF STORIES.</Text></span><h1><Text>Rwanda, closer</Text><br /><Text>to the </Text><em><Text>heart.</Text></em></h1><p><Text>The forests, the savannah, the people you meet. Discover Rwanda with those who call it home.</Text></p><div className="hero-actions"><Link className="button cream" href="#experiences"><Text>Find what moves you</Text><ArrowDown size={19}/></Link><Link className="hero-secondary" href="#people"><Text>Meet your local guides</Text><ArrowUpRight size={17}/></Link></div></div>
      <div className="hero-foot"><span><MapPin size={15} /><Text>Volcanoes National Park, Rwanda</Text></span><LocalizedTag as="a" href="#services" aria-label="Discover the story below"><ArrowDown size={20} /></LocalizedTag><span><Text>LOCALLY ROOTED. PERSONALLY CRAFTED.</Text></span></div>
    </section>
    <TrustBar/><div className="promise"><span><Compass /><Text>Designed around you</Text></span><span><MapPin /><Text>Guided by local knowledge</Text></span><span><Heart /><Text>Travel with connection</Text></span></div>
    <section className="home-welcome" id="services">
      <div className="home-welcome-photos"><div className="home-welcome-landscape"><Image src="/images/rwanda-hills.webp" alt="A road leading towards Rwanda’s volcanic mountains" fill sizes="(max-width:700px) 100vw, 50vw" /></div><div className="home-welcome-detail"><Image src="/images/hillsome-gorilla-group.webp" alt="Mountain gorillas in the lush rainforest of Rwanda" fill sizes="(max-width:700px) 44vw, 23vw" /></div><span className="image-caption"><Text>LANDSCAPES. PEOPLE. CONNECTION.</Text></span></div>
      <div className="home-welcome-copy"><span className="eyebrow"><Text>WELCOME TO OUR RWANDA</Text></span><h2><Text>The most memorable places</Text><br /><em><Text>become personal stories.</Text></em></h2><p><Text>A slow morning on the lake, a first glimpse of gorillas, a conversation that stays with you. Rwanda is the place we call home. We love sharing the moments, people and landscapes that make it unforgettable.</Text></p><p><Text>Our local team turns your interests into thoughtful, privately guided experiences, with time to explore at your own pace.</Text></p><p><Text>Our guides can assist you in both English and French. Tell us your preferred language when enquiring so we can confirm availability.</Text></p><ul>{homeServices.map(service => <li key={service.href}><Check size={17} aria-hidden="true" /><Link href={service.href}><Text>{service.title}</Text></Link></li>)}</ul><Link href="/services" className="text-link"><Text>Get to know our services</Text><ArrowUpRight size={18} /></Link></div>
    </section>
    <section className="home-moments" id="experiences">
      <div className="section home-moments-heading"><span className="eyebrow"><Text>FOLLOW YOUR CURIOSITY</Text></span><h2><Text>What calls you</Text><br /><em><Text>to Rwanda?</Text></em></h2><p><Text>Is it the thrill of an encounter, the quiet of the forest, or time to slow down by the water? Start with the feeling. The itinerary can come later.</Text></p></div>
      <div className="home-moment-grid">{moments.map(moment => <Link className="home-moment" href={moment.href} key={moment.href}><Image src={`/images/${moment.image}`} alt={moment.alt} fill sizes="(max-width:700px) 100vw, 33vw" /><div><h3><Text>{moment.title}</Text></h3><p><Text>{moment.text}</Text></p><span><Text>{moment.link}</Text><ArrowUpRight size={18} /></span></div></Link>)}</div>
    </section>
    <section className="story-split" id="people"><div className="story-image"><Image src="/images/hillsome-travellers-safari.webp" alt="Two travellers standing between Hillsome Trails safari vehicles" fill sizes="(max-width:700px) 100vw, 50vw" /><span className="image-caption"><Text>YOUR LOCAL CONNECTION</Text></span></div><div className="story-content"><span className="eyebrow"><Text>THE PEOPLE WHO KNOW THE WAY</Text></span><h2><Text>Not just a guide.</Text><br /><em><Text>Someone who calls it home.</Text></em></h2><p><Text>Rwanda is our home. Sharing it with you means knowing when to take the scenic road, where to pause, and how to make space for your interests.</Text></p><p><Text>Meet the people who walk these paths, share their knowledge and help you find a Rwanda journey that feels like your own.</Text></p><Link className="text-link" href="/about"><Text>Meet the people behind your journey</Text><ArrowUpRight size={18} /></Link></div></section>
    <section className="home-community"><div className="home-community-photo supplied-portrait"><Image src="/images/impact-back-to-school.webp" alt="Four children in school uniforms with backpacks, standing in a garden" fill sizes="(max-width:700px) 100vw, 50vw" /></div><div className="home-community-copy"><span className="eyebrow"><Text>PEOPLE AT THE HEART OF THE JOURNEY</Text></span><h2><Text>The places we love.</Text><br /><Text>The people </Text><em><Text>we care for.</Text></em></h2><p><Text>Meaningful travel begins with respect for the people who make a place special. Explore our approach to community engagement and ways to get involved.</Text></p><Link className="button outline" href="/community"><Text>Community Impact</Text><ArrowUpRight size={18} /></Link><Link className="text-link" href="/plan?interest=community"><Text>Ask how you can support</Text><ArrowUpRight size={17}/></Link><small><Text>They went back to school</Text></small></div></section>
    <TravellerReviews />
    <div className="reviews-extra-link"><Link className="text-link" href="/reviews"><Text>Explore more traveller stories</Text><ArrowUpRight size={16}/></Link></div>
    <section className="section home-journal" aria-labelledby="home-journal-heading">
      <div className="section-heading"><div><span className="eyebrow"><Text>THE HILLSOME JOURNAL</Text></span><h2 id="home-journal-heading"><Text>Rwanda has stories.</Text><br /><em><Text>Every journey finds its own.</Text></em></h2></div><div><p><Text>A good journey starts long before you pack. Read about the landscapes, people and slower moments that make Rwanda stay with you.</Text></p><Link className="text-link" href="/journal"><Text>Discover more stories</Text><ArrowUpRight size={18}/></Link></div></div>
      <div className="home-journal-layout">
        {launchArticles.slice(0,3).map((post, index) => <article className={index === 0 ? "home-journal-story lead" : "home-journal-story"} key={post.slug}><Link href={`/journal/${post.slug}`} aria-label={`Read ${post.title}`}>
          <div className="home-journal-picture"><Image src={post.cover_image} alt={post.image_alt} fill sizes={index === 0 ? "(max-width:850px) 100vw, 55vw" : "(max-width:850px) 100vw, 19vw"} /></div>
          <div className="home-journal-caption"><span className="eyebrow"><Text>{post.category}</Text></span><h3><Text>{post.title}</Text></h3><p><Text>{post.excerpt}</Text></p><span className="home-journal-open"><Text>Read the story</Text><ArrowUpRight size={18} aria-hidden="true"/></span></div>
        </Link></article>)}
      </div>
    </section>
    <section className="section featured-home-journeys" aria-labelledby="featured-home-journeys-heading"><div className="section-heading"><div><span className="eyebrow"><Text>JOURNEYS TO INSPIRE YOU</Text></span><h2 id="featured-home-journeys-heading"><Text>Find the journey</Text><br /><em><Text>that calls to you.</Text></em></h2></div><div><p><Text>These are places to begin imagining, not fixed packages you need to choose today. Browse the ideas, take your time and follow what interests you.</Text></p><Link className="text-link" href="/tours"><Text>Browse all 27 journey ideas</Text><ArrowUpRight size={18} /></Link></div></div><div className="tour-grid">{tours.filter(tour => ['gorilla-trekking','akagera-in-a-day','best-of-rwanda'].includes(tour.slug)).map(tour => <TourCard key={tour.slug} tour={tour} />)}</div></section>
    <section className="section home-destinations" id="destinations">
      <div className="section-heading"><div><span className="eyebrow"><Text>GET TO KNOW RWANDA</Text></span><h2><Text>Let a place</Text><br /><em><Text>catch your imagination.</Text></em></h2></div><div><p><Text>Savannah mornings. Forest paths. Islands on the horizon. Open a guide and discover the Rwanda that speaks to you.</Text></p><Link className="text-link" href="/rwanda"><Text>Explore our destination guides</Text><ArrowUpRight size={18} /></Link></div></div><DestinationGrid compact />
    </section>
    <section className="section why-hillsome"><div className="section-heading"><div><span className="eyebrow"><Text>WHY TRAVEL WITH HILLSOME</Text></span><h2><Text>Local people. Personal care.</Text></h2></div><Link className="text-link" href="/about"><Text>Meet your guides</Text><ArrowUpRight size={17}/></Link></div><div className="participation-steps"><article><h3><Text>A route around you</Text></h3><p><Text>Private journeys shaped around your interests, budget and preferred pace.</Text></p></article><article><h3><Text>Experience on the ground</Text></h3><p><Text>Our team brings together over 15 years of Rwanda guiding experience, grounded in local knowledge and genuine care for every journey.</Text></p></article><article><h3><Text>Inclusion starts with listening</Text></h3><p><Text>Discuss access, interpretation and support early so suitable arrangements can be confirmed.</Text></p></article></div></section><section className="section home-plan-support"><BookingSteps/><div><h2><Text>Curious about the cost?</Text></h2><p><Text>Explore official permit and park fees, then ask for a complete quotation around your budget.</Text></p><Link className="button outline" href="/pricing"><Text>Budgets & park fees</Text><ArrowUpRight size={18}/></Link><Link className="text-link" href="/travel-guide"><Text>Travel prepared</Text><ArrowUpRight size={17}/></Link></div></section>
    <QuickJourneyStart />
    <CTA />
  </>;
}
