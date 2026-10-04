'use client';

import { LocalizedTag } from '@/components/localized-elements';

import { Text, useLanguage } from '@/components/language';

import { useState } from 'react';
import Link from 'next/link';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { collections, type TourSummary } from '@/lib/tour-types';
import { TourCard } from './ui';

const categories = ['All experiences', 'Wildlife', 'Primates', 'Culture', 'Nature', 'Lakes', 'Discovery'];

export function TourBrowser({ journeys, initialCollection = 'all' }: { journeys: TourSummary[]; initialCollection?: string }) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All experiences');
  const [duration, setDuration] = useState('Any duration');
  const [collection, setCollection] = useState(collections.some(item => item.id === initialCollection) ? initialCollection : 'all');
  const results = journeys.filter(tour =>
    (category === 'All experiences' || tour.category === category) &&
    (collection === 'all' || tour.collection === collection) &&
    (duration === 'Any duration' || (duration === '1 day' ? tour.days === 1 : duration === '2–4 days' ? tour.days >= 2 && tour.days <= 4 : duration === '5–8 days' ? tour.days >= 5 && tour.days <= 8 : tour.days >= 9)) &&
    `${t(tour.title)} ${t(tour.place)} ${t(tour.description)} ${tour.highlights.map(t).join(' ')} ${tour.title} ${tour.sourceName} ${tour.place} ${tour.description} ${tour.highlights.join(' ')} ${tour.days} days ${tour.collection === 'accessible' ? 'accessible accessibility inclusive' : ''}`.toLowerCase().includes(query.trim().toLowerCase())
  );
  const hasFilters = query || category !== 'All experiences' || duration !== 'Any duration' || collection !== 'all';
  function reset() { setQuery(''); setCategory('All experiences'); setDuration('Any duration'); setCollection('all'); }

  return <>
    <div className="journey-tools">
      <div className="search-field">
        <Search size={20} aria-hidden="true" />
        <LocalizedTag as="input" aria-label="Search journeys" placeholder="Search a place or experience" value={query} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)} />
        {<Text>{query && <LocalizedTag as="button" className="icon-button" aria-label="Clear search" onClick={() => setQuery('')}><X size={18} /></LocalizedTag>}</Text>}
      </div>
      <label className="duration-filter"><Text>{"Journey collection"}</Text><select value={collection} onChange={event => setCollection(event.target.value)}><option value="all"><Text>{"All journeys"}</Text></option>{<Text>{collections.map(item => <option key={item.id} value={item.id}>{<Text>{item.title}</Text>}</option>)}</Text>}</select></label>
      <label className="duration-filter"><Text>{"Time to explore"}</Text><select value={duration} onChange={event => setDuration(event.target.value)}>{<Text>{['Any duration', '1 day', '2–4 days', '5–8 days', '9+ days'].map(value => <option key={value} value={value}>{<Text>{value}</Text>}</option>)}</Text>}</select></label>
    </div>
    <LocalizedTag as="div" className="filters" role="group" aria-label="Filter by experience">{<Text>{categories.map(value => <button aria-pressed={category === value} className={category === value ? 'active' : ''} key={value} onClick={() => setCategory(value)}>{<Text>{value}</Text>}</button>)}</Text>}</LocalizedTag>
    <div className="results-line"><p role="status" aria-live="polite">{<Text>{results.length}</Text>} {<Text>{results.length === 1 ? 'journey' : 'journeys'}</Text>}<Text>{" to discover"}</Text></p>{<Text>{hasFilters && <button className="text-link" onClick={reset}><Text>{"Clear filters "}</Text><X size={15} /></button>}</Text>}</div>
    <div className="tour-grid">{<Text>{results.map(tour => <TourCard key={tour.slug} tour={tour} />)}</Text>}</div>
    {<Text>{!results.length && <div className="empty"><span className="eyebrow"><Text>{"THERE’S ALWAYS ANOTHER TRAIL"}</Text></span><h2><Text>{"Let’s find your Rwanda."}</Text></h2><p><Text>{"Try another search, or tell us what you have in mind."}</Text></p><div className="empty-actions"><button className="button outline" onClick={reset}><Text>{"Reset filters"}</Text></button><Link className="button" href="/plan"><Text>{"Create a personal journey "}</Text><ArrowUpRight size={18} /></Link></div></div>}</Text>}
  </>;
}
