import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, Check, Compass, MapPin } from 'lucide-react';
import Image from '@/components/localized-image';
import { Text } from '@/components/language';
import { FAQ } from '@/components/faq';
import { localizeMetadata } from '@/lib/i18n/metadata';
import { getLanguagePreference } from '@/lib/i18n/server';
import styles from './stays.module.css';

export async function generateMetadata() {
  const { language } = await getLanguagePreference();
  return localizeMetadata({
    title: 'Rwanda Hotels & Lodges | Plan Your Stay',
    description: 'Explore where to stay in Rwanda: Volcanoes lodges, Akagera safari stays, Lake Kivu hideaways, Nyungwe rainforest retreats and Kigali hotels. Plan your accommodation with local guidance.'
  }, language, '/stays');
}

const places = [
  {
    name: 'Volcanoes & Musanze',
    kind: 'THE MOUNTAIN MORNING',
    image: '/images/hillsome-volcanic-landscape.webp',
    alt: 'Green farmland beneath the volcanic mountains of northern Rwanda',
    text: 'Wake close to the volcanoes, with mist on the hills and a quieter start before your gorilla trek. The right base matters when the forest calls early.',
    insight: 'Consider the drive to the park briefing point.',
    href: '/rwanda/volcanoes'
  },
  {
    name: 'Akagera National Park',
    kind: 'THE SAFARI SUNRISE',
    image: '/images/hillsome-savannah-landscape.webp',
    alt: 'Open savannah and distant hills in Rwanda',
    text: 'Let the day begin with birdsong and wide horizons. A safari stay can make room for early game drives, evenings by the water and a slower pace.',
    insight: 'Ask about access to your planned safari activities.',
    href: '/rwanda/akagera'
  },
  {
    name: 'Lake Kivu',
    kind: 'THE SLOWER AFTERNOON',
    image: '/images/lake-kivu.webp',
    alt: 'Green shores and blue water at Lake Kivu',
    text: 'Trade the road for lakeside air. Choose a place where the view, the water and unhurried time become part of the journey.',
    insight: 'Think about shoreline location and onward travel.',
    href: '/rwanda/lake-kivu'
  },
  {
    name: 'Nyungwe Forest',
    kind: 'THE RAINFOREST RETREAT',
    image: '/images/nyungwe-forest.webp',
    alt: 'Green rainforest ridges and mist in Nyungwe',
    text: 'Rainforest mornings have a different rhythm. Stay within practical reach of chimpanzee trekking, forest walks and the canopy experience.',
    insight: 'Confirm journey times to the activity meeting point.',
    href: '/rwanda/nyungwe'
  },
  {
    name: 'Kigali',
    kind: 'THE CITY WELCOME',
    image: '/images/kigali-city.webp',
    alt: 'The city of Kigali surrounded by green hills',
    text: 'A comfortable first or final night gives you time to settle in, discover the city and begin the next chapter without rushing.',
    insight: 'Check airport transfers and departure timings.',
    href: '/rwanda/kigali'
  }
] as const;

const stayStyles = [
  { number: '01', title: 'A special retreat', description: 'For travellers who dream of secluded views, thoughtful design and more time to linger between experiences.' },
  { number: '02', title: 'Comfort with character', description: 'For inviting, well-located stays with a sense of place, a welcoming atmosphere and an easy daily rhythm.' },
  { number: '03', title: 'Simple and considered', description: 'For travellers who value practical comfort, local character and spending more of their budget on the journey itself.' }
] as const;

const checks = [
  'Location, road access and drive times',
  'Room types, sharing and family arrangements',
  'Meals, inclusions and any extra charges',
  'Accessibility and individual requirements',
  'Availability, cancellation terms and final rates'
] as const;

export default function StaysPage() {
  return <>
    <section className={styles.hero} aria-labelledby="stays-title">
      <div className={styles.heroCopy}>
        <span className={styles.overline}><Text>THE ART OF STAYING IN RWANDA</Text></span>
        <h1 id="stays-title"><Text>Stay close to</Text><br/><em><Text>what moves you.</Text></em></h1>
        <p><Text>Some mornings begin above the clouds. Others begin beside a lake. Where you stay should feel like part of your Rwanda story, not simply a room along the way.</Text></p>
        <a href="#places" className={styles.heroLink}><Text>Find your kind of place</Text><ArrowDownRight size={19} aria-hidden="true"/></a>
      </div>
      <div className={styles.heroPhoto}>
        <Image src="/images/Magashi_19-1024x683.webp" alt="A lodge in a natural setting" fill priority sizes="(max-width: 800px) 100vw, 54vw" />
        <span className={styles.photoCredit}><Text>THE JOURNEY CONTINUES AFTER THE DAY'S ADVENTURES</Text></span>
      </div>
    </section>

    <section className={styles.intro} aria-labelledby="stays-intro">
      <div><span className={styles.label}><Text>MORE THAN A PLACE TO SLEEP</Text></span>
        <h2 id="stays-intro"><Text>The feeling of a place</Text><br/><em><Text>stays with you.</Text></em></h2></div>
      <div className={styles.introCopy}>
        <p><Text>Perhaps it is the first light over the Virunga mountains, a quiet veranda after a safari, or the sound of Lake Kivu at dusk. We help you find accommodation that fits the experience you came for.</Text></p>
        <p><Text>From boutique city hotels and welcoming guesthouses to rainforest retreats and safari lodges, we start with your interests, your comfort and the route you want to travel.</Text></p>
      </div>
    </section>

    <section className={styles.placesSection} id="places" aria-labelledby="places-title">
      <div className={styles.sectionHead}>
        <div><span className={styles.label}><Text>FIVE DIFFERENT WAYS TO WAKE UP</Text></span><h2 id="places-title"><Text>First, choose the setting.</Text></h2></div>
        <p><Text>Explore the landscapes that shape each stay. These are destination photographs, not a live hotel inventory.</Text></p>
      </div>
      <div className={styles.placeGrid}>
        {places.map((place, index) => <article className={styles.place} key={place.name}>
          <Link className={styles.placeLink} href={place.href} aria-label={place.name + ': explore the destination guide'}>
            <Image src={place.image} alt={place.alt} fill sizes={index === 0 ? '(max-width: 700px) 100vw, (max-width: 1050px) 65vw, 60vw' : '(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw'} />
            <div className={styles.placeShade} aria-hidden="true"/>
            <div className={styles.placeInfo}><span className={styles.placeTag}><Text>{place.kind}</Text></span><h3><Text>{place.name}</Text></h3><p><Text>{place.text}</Text></p><span className={styles.placeArrow}><Text>Explore the place</Text><ArrowUpRight size={18} aria-hidden="true"/></span></div>
          </Link>
          <p className={styles.placeHint}><MapPin size={16} aria-hidden="true"/><Text>{place.insight}</Text></p>
        </article>)}
      </div>
    </section>

    <section className={styles.comfortSection} aria-labelledby="comfort-title">
      <div className={styles.sectionHead}><div><span className={styles.label}><Text>YOUR OWN IDEA OF COMFORT</Text></span>
        <h2 id="comfort-title"><Text>There is no single</Text><br/><em><Text>way to stay well.</Text></em></h2></div>
        <p><Text>Tell us what matters to you. We can discuss different levels of comfort without deciding your budget or style for you.</Text></p>
      </div>
      <div className={styles.comfortGrid}>{stayStyles.map(item=><article className={styles.comfortCard} key={item.number}>
        <span>{item.number}</span><h3><Text>{item.title}</Text></h3><p><Text>{item.description}</Text></p>
      </article>)}</div>
    </section>

    <section className={styles.understanding} aria-labelledby="details-title">
      <div className={styles.detailsPhoto}>
        <Image src="/images/hillsome-lake-sunset.webp" alt="Golden light settling over a lake in Rwanda" fill sizes="(max-width: 800px) 100vw, 50vw" />
        <span className={styles.detailsPhotoCaption}><Text>TIME TO TAKE IT ALL IN</Text></span>
      </div>
      <div className={styles.detailsCopy}>
        <span className={styles.label}><Text>THE DETAILS MAKE THE DIFFERENCE</Text></span>
        <h2 id="details-title"><Text>Beautiful stays.</Text><br/><em><Text>Thoughtful planning.</Text></em></h2>
        <p><Text>A lovely view means more when the practical details fit your journey. Before anything is confirmed, our team discusses and checks the arrangements that matter.</Text></p>
        <ul>{checks.map(check=><li key={check}><Check size={19} aria-hidden="true"/><Text>{check}</Text></li>)}</ul>
        <Link href="/booking-guide" className={styles.simpleLink}><Text>Understand how confirmation works</Text><ArrowUpRight size={18} aria-hidden="true"/></Link>
      </div>
    </section>

    <section className={styles.process} aria-labelledby="process-title">
      <div><span className={styles.label}><Text>A CONVERSATION, NOT A CHECKOUT PAGE</Text></span><h2 id="process-title"><Text>Let the journey</Text><br/><em><Text>shape the stay.</Text></em></h2></div>
      <div className={styles.processSteps}>
        <div><Compass size={23} aria-hidden="true"/><h3><Text>Tell us the feeling</Text></h3><p><Text>Share the places, dates, number of travellers, preferred comfort, budget and anything important to you.</Text></p></div>
        <div><Compass size={23} aria-hidden="true"/><h3><Text>Consider the options</Text></h3><p><Text>We discuss suitable locations and room arrangements, then check availability and conditions for your dates.</Text></p></div>
        <div><Compass size={23} aria-hidden="true"/><h3><Text>Decide with clarity</Text></h3><p><Text>Review your personal quotation and what is included. Your accommodation is not reserved until Hillsome Trails team confirms it.</Text></p></div>
      </div>
    </section>

    <section className={styles.faqSection} aria-labelledby="stays-faq-title">
      <div><span className={styles.label}><Text>BEFORE YOU CHOOSE</Text></span><h2 id="stays-faq-title"><Text>A few helpful</Text><br/><em><Text>answers.</Text></em></h2>
        <Link className={styles.simpleLink} href="/pricing"><Text>Budgets & park fees</Text><ArrowUpRight size={18} aria-hidden="true"/></Link>
      </div>
      <FAQ items={[
        { question: 'Can you arrange a hotel without a full tour?', answer: 'Tell our team what you need. We can discuss a hotel or lodge request on its own and confirm which arrangements are possible for your dates.' },
        { question: 'Are the lodges shown available to book?', answer: 'The images and places on this page are for travel inspiration, not a real-time list of rooms. Hillsome Trails team checks suitable accommodation and availability before making a proposal.' },
        { question: 'How much will my stay cost?', answer: 'Rates depend on the property, season, room type, guests, meals and available offers. Ask for a personalised quotation with the total price, currency, inclusions and cancellation conditions.' },
        { question: 'Can you help with family or accessible accommodation?', answer: 'Yes. Share the ages of any children, room-sharing preferences and any mobility or accessibility needs. Specific facilities and arrangements must be checked with each property.' },
        { question: 'Does sending an enquiry reserve a room?', answer: 'No. An enquiry starts the conversation. Your stay is only confirmed once Hillsome Trails team explicitly confirms availability and the agreed booking terms.' }
      ]}/>
    </section>

    <section className={styles.outro} aria-labelledby="outro-title">
      <div><span className={styles.label}><Text>YOUR RWANDA. YOUR RHYTHM.</Text></span><h2 id="outro-title"><Text>Tell us where you</Text><br/><em><Text>dream of waking up.</Text></em></h2><p><Text>Start with a place, a feeling or just an idea. We will help with the practical details when you are ready.</Text></p></div>
      <div className={styles.outroLinks}><Link href="/plan" className={styles.outroButton}><Text>Discuss your accommodation</Text><ArrowUpRight size={18} aria-hidden="true"/></Link>
      <Link href="/rwanda" className={styles.outroSecondary}><Text>Keep exploring Rwanda</Text><ArrowUpRight size={17} aria-hidden="true"/></Link></div>
    </section>
  </>;
}
