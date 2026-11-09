'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from '@/components/localized-image';
import { ArrowUpRight, Check, MessageCircle, Star } from 'lucide-react';
import { Text } from './language';
import { feeHint, practical, feeSources, type PracticalKey } from '@/lib/travel';
import { reviewSources, tripadvisorReviewCount } from '@/lib/reviews';
import type { TourSummary } from '@/lib/tour-types';

type TripadvisorSummary = { rating: string; count: number };
let cachedTripadvisorSummary: TripadvisorSummary | null = null;
let inflightTripadvisorSummary: Promise<TripadvisorSummary> | null = null;

export function useTripadvisorSummary(): TripadvisorSummary {
  const [summary, setSummary] = useState<TripadvisorSummary>(
    cachedTripadvisorSummary ?? { rating: '5.0', count: tripadvisorReviewCount }
  );
  useEffect(() => {
    if (cachedTripadvisorSummary) {
      setSummary(cachedTripadvisorSummary);
      return;
    }
    if (!inflightTripadvisorSummary) {
      inflightTripadvisorSummary = fetch('/api/reviews/tripadvisor?format=json')
        .then(res => (res.ok ? res.json() : null))
        .then(data => {
          const next: TripadvisorSummary = {
            rating: typeof data?.rating === 'string' && /^\d\.\d$/.test(data.rating) ? data.rating : '5.0',
            count: typeof data?.count === 'number' && data.count > 0 ? data.count : tripadvisorReviewCount,
          };
          cachedTripadvisorSummary = next;
          return next;
        })
        .catch(() => ({ rating: '5.0', count: tripadvisorReviewCount }));
    }
    inflightTripadvisorSummary.then(next => setSummary(next));
  }, []);
  return summary;
}

export function TrustBar() {
  const { rating, count } = useTripadvisorSummary();
  return <div className="trust-bar"><a href={reviewSources.tripadvisor} target="_blank" rel="noopener noreferrer"><Image src="/review-platforms/tripadvisor.svg" alt="Tripadvisor" width={100} height={24} /><span><strong>{`${rating} / 5`}</strong> · <Text>{`${count} reviews`}</Text></span></a><span><Check size={18} /><Text>Locally owned, Kigali based</Text></span><span><Check size={18} /><Text>Our team · 15+ years of guiding experience</Text></span><Link href="/pricing"><Text>Clear permit & park fees</Text><ArrowUpRight size={16} /></Link></div>;
}
export function ReviewScore() {
  const { rating, count } = useTripadvisorSummary();
  return <a className="review-score" href={reviewSources.tripadvisor} target="_blank" rel="noopener noreferrer"><Image src="/review-platforms/tripadvisor.svg" alt="Tripadvisor" width={118} height={25} /><div><span className="score-stars" aria-label="5 out of 5"><Star /><Star /><Star /><Star /><Star /></span><strong>{`${rating} / 5`} · <Text>{`${count} reviews`}</Text></strong><small><Text>Public listing checked 6 October 2026. Scores can change.</Text></small></div><ArrowUpRight size={20} /></a>;
}
export function FeeHint({tour}: {tour: TourSummary}) {
  const hint = feeHint(tour);
  return <Link href="/pricing" className="fee-hint"><strong><Text>{hint.label}</Text></strong><small><Text>{hint.detail}</Text></small></Link>;
}
export function BookingSteps({compact=false}: {compact?: boolean}) {
  return <div className={`booking-next${compact ? ' compact' : ''}`}><span className="eyebrow"><Text>WHAT HAPPENS NEXT</Text></span><h3><Text>From an idea to a confirmed journey.</Text></h3><ol>{[
    ['Share your plans', 'Send your dates, interests and budget.'],
    ['Receive a personal proposal', 'We check permits and stays, then set out costs and inclusions.'],
    ['Agree and confirm', 'Review payment and cancellation terms before confirming with Hillsome Trails team.'],
  ].map(([title,body])=><li key={title}><strong><Text>{title}</Text></strong><span><Text>{body}</Text></span></li>)}</ol><Link className="text-link" href="/booking-guide"><Text>How booking works</Text><ArrowUpRight size={16} /></Link></div>;
}
export function PracticalInfo({places}: {places: PracticalKey[]}) {
  return <div className="practical-info" id="practical"><span className="eyebrow"><Text>PACE, SEASONS & PREPARATION</Text></span><h3><Text>Know before you go.</Text></h3><p><Text>June to mid-September is generally drier, with easier roads and paths. Rain is possible throughout the year, so it is worth packing a light waterproof layer.</Text> <a href={feeSources.weather} target="_blank" rel="noopener noreferrer"><Text>Official weather guide</Text><ArrowUpRight size={13} /></a></p>{places.map(place => {
    const guidance = practical[place];
    const timing = (guidance as { timing?: string }).timing;
    return <article key={place}><h4><Text>{guidance.pace}</Text></h4><p><Text>{guidance.terrain}</Text></p><dl>{timing ? <div><dt><Text>Timing & arrangements</Text></dt><dd><Text>{timing}</Text></dd></div> : null}<div><dt><Text>What to pack</Text></dt><dd><Text>{guidance.packing}</Text></dd></div></dl><div className="practical-links"><a href={guidance.source} target="_blank" rel="noopener noreferrer"><Text>Destination guide</Text><ArrowUpRight size={15} /></a><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(guidance.map)}`} target="_blank" rel="noopener noreferrer"><Text>Open location map</Text><ArrowUpRight size={15} /></a></div></article>;
  })}<Link href="/travel-guide" className="text-link"><Text>More Rwanda travel advice</Text><ArrowUpRight size={17} /></Link></div>;
}
export function ContactDock() {
  return <a className="whatsapp-dock" href="https://wa.me/250788320805" target="_blank" rel="noopener noreferrer"><MessageCircle size={22} aria-hidden="true" /><Text>Chat on WhatsApp</Text></a>;
}
