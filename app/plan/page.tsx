import { localizeMetadata } from '@/lib/i18n/metadata';
import { getLanguagePreference } from '@/lib/i18n/server';
import { Text } from '@/components/language';
import Image from '@/components/localized-image';
import { BookingSteps } from '@/components/travel-support';
import Link from 'next/link';
import { Planner } from '@/components/planner';
import { tours, tourSummary } from '@/lib/tours';
import { requestsReady } from '@/lib/requests-server';

export async function generateMetadata() { const {language} = await getLanguagePreference(); return localizeMetadata({ title: 'Plan your journey', description: 'Request a personal Rwanda tour quotation with your dates, group, country, budget and access needs. Contact the local Hillsome Trails team by email or WhatsApp.' },language,'/plan'); }

export default async function Page({ searchParams }: { searchParams: Promise<{ tour?: string; mode?: string; interest?: string; focus?: string; start?: string; end?: string; guests?: string }> }) {
  const params = await searchParams;
  const community = params.interest === 'community';
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Kigali', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const validDate = (value: unknown) => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && value >= today ? value : '';
  const start = validDate(params.start);
  const end = validDate(params.end);
  const guests = typeof params.guests === 'string' && /^\d{1,2}$/.test(params.guests) && Number(params.guests) >= 1 && Number(params.guests) <= 50 ? params.guests : '2';
  return <section className="section plan-layout">
    <div className="plan-intro"><span className="eyebrow"><Text>{community ? 'HILLSOME TRAILS BRICK' : 'LET’S FIND YOUR TRAIL'}</Text></span><h1>{<Text>{community ? <><Text>{"Our community."}</Text><br /><em><Text>Your part in it.</Text></em></> : <><Text>{"Your journey."}</Text><br /><em><Text>Your way.</Text></em></>}</Text>}</h1><p><Text>{community ? 'A thoughtful idea can be the beginning of something meaningful. Tell us where you would like to help.' : 'A first idea or a fully formed dream. Tell us a little about yourself, and we’ll help shape the rest.'}</Text></p>
      <div className="plan-photo"><Image src={community ? '/images/community-landscape.webp' : '/images/rwanda-hills.webp'} alt={community ? 'Rwandan fields and volcanic mountains' : 'A road leading towards Rwanda’s green mountains'} fill sizes="(max-width:850px) 100vw, 40vw" /></div>
      <div className="plan-contact"><span className="eyebrow"><Text>{"A PERSONAL CONVERSATION"}</Text></span><a href="tel:+250788320805"><Text>{"+250 788 320 805"}</Text></a><a href="mailto:info@hillsometrails.com"><Text>{"info@hillsometrails.com"}</Text></a><p><Text>{community ? 'Our team will discuss current priorities and suitable support with you.' : 'All journeys are quoted personally. Dates, permits and arrangements are confirmed by our team.'}</Text></p></div>
      {!community && <><Link className="text-link" href="/pricing"><Text>Budgets & park fees</Text></Link><BookingSteps compact/></>}
    </div>
    <Planner key={`${params.tour || ''}:${params.mode || ''}:${params.focus || ''}:${start}:${end}:${guests}:${community}`} journeys={tours.map(tourSummary)} initialTour={params.tour} initialMode={params.mode} initialFocus={params.focus} initialStart={start} initialEnd={end && (!start || end >= start) ? end : ''} initialGuests={guests} community={community} today={today} online={requestsReady()} />
  </section>;
}
