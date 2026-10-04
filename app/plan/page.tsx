import Image from 'next/image';
import { Planner } from '@/components/planner';
import { tours, tourSummary } from '@/lib/tours';
import { requestsReady } from '@/lib/requests-server';

export const metadata = { title: 'Plan your journey', description: 'Plan a private Rwanda journey or start a conversation about Hillsome Trails’ community programme.' };

export default async function Page({ searchParams }: { searchParams: Promise<{ tour?: string; mode?: string; interest?: string; focus?: string }> }) {
  const params = await searchParams;
  const community = params.interest === 'community';
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Kigali', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  return <section className="section plan-layout">
    <div className="plan-intro"><span className="eyebrow">{community ? 'SEEDS OF LOVE' : 'LET’S FIND YOUR TRAIL'}</span><h1>{community ? <>Our community.<br />Your <em>part in it.</em></> : <>Your journey.<br />Your <em>way.</em></>}</h1><p>{community ? 'A thoughtful idea can be the beginning of something meaningful. Tell us where you would like to help.' : 'A first idea or a fully formed dream. Tell us a little about yourself, and we’ll help shape the rest.'}</p>
      <div className="plan-photo"><Image src={community ? '/images/community-landscape.webp' : '/images/rwanda-hills.webp'} alt={community ? 'Rwandan fields and volcanic mountains' : 'A road leading towards Rwanda’s green mountains'} fill sizes="(max-width:850px) 100vw, 40vw" /></div>
      <div className="plan-contact"><span className="eyebrow">A PERSONAL CONVERSATION</span><a href="tel:+250788320805">+250 788 320 805</a><a href="mailto:info@hillsometrails.com">info@hillsometrails.com</a><p>{community ? 'Our team will discuss current priorities and suitable support with you.' : 'All journeys are quoted personally. Dates, permits and arrangements are confirmed by our team.'}</p></div>
    </div>
    <Planner key={`${params.tour || ''}:${params.mode || ''}:${params.focus || ''}:${community}`} journeys={tours.map(tourSummary)} initialTour={params.tour} initialMode={params.mode} initialFocus={params.focus} community={community} today={today} online={requestsReady()} />
  </section>;
}
