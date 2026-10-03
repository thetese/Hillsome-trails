'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { collections, type TourSummary } from '@/lib/tour-types';
import { TourCard } from './ui';

const categories = ['All experiences', 'Wildlife', 'Primates', 'Culture', 'Nature', 'Lakes', 'Discovery'];

export function TourBrowser({ journeys, initialCollection = 'all' }: { journeys: TourSummary[]; initialCollection?: string }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All experiences');
  const [duration, setDuration] = useState('Any duration');
  const [collection, setCollection] = useState(collections.some(item => item.id === initialCollection) ? initialCollection : 'all');
  const results = journeys.filter(tour =>
    (category === 'All experiences' || tour.category === category) &&
    (collection === 'all' || tour.collection === collection) &&
    (duration === 'Any duration' || (duration === '1 day' ? tour.days === 1 : duration === '2–4 days' ? tour.days >= 2 && tour.days <= 4 : duration === '5–8 days' ? tour.days >= 5 && tour.days <= 8 : tour.days >= 9)) &&
    `${tour.title} ${tour.sourceName} ${tour.place} ${tour.description} ${tour.highlights.join(' ')} ${tour.days} days ${tour.collection === 'accessible' ? 'accessible accessibility inclusive' : ''}`.toLowerCase().includes(query.trim().toLowerCase())
  );
  const hasFilters = query || category !== 'All experiences' || duration !== 'Any duration' || collection !== 'all';
  function reset() { setQuery(''); setCategory('All experiences'); setDuration('Any duration'); setCollection('all'); }

  return <>
    <div className="journey-tools">
      <div className="search-field">
        <Search size={20} aria-hidden="true" />
        <input aria-label="Search journeys" placeholder="Search a place or experience" value={query} onChange={event => setQuery(event.target.value)} />
        {query && <button className="icon-button" aria-label="Clear search" onClick={() => setQuery('')}><X size={18} /></button>}
      </div>
      <label className="duration-filter">Journey collection<select value={collection} onChange={event => setCollection(event.target.value)}><option value="all">All journeys</option>{collections.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
      <label className="duration-filter">Time to explore<select value={duration} onChange={event => setDuration(event.target.value)}>{['Any duration', '1 day', '2–4 days', '5–8 days', '9+ days'].map(value => <option key={value}>{value}</option>)}</select></label>
    </div>
    <div className="filters" role="group" aria-label="Filter by experience">{categories.map(value => <button aria-pressed={category === value} className={category === value ? 'active' : ''} key={value} onClick={() => setCategory(value)}>{value}</button>)}</div>
    <div className="results-line"><p role="status" aria-live="polite">{results.length} {results.length === 1 ? 'journey' : 'journeys'} to discover</p>{hasFilters && <button className="text-link" onClick={reset}>Clear filters <X size={15} /></button>}</div>
    <div className="tour-grid">{results.map(tour => <TourCard key={tour.slug} tour={tour} />)}</div>
    {!results.length && <div className="empty"><span className="eyebrow">THERE’S ALWAYS ANOTHER TRAIL</span><h2>Let’s find your Rwanda.</h2><p>Try another search, or tell us what you have in mind.</p><div className="empty-actions"><button className="button outline" onClick={reset}>Reset filters</button><Link className="button" href="/plan">Create a personal journey <ArrowUpRight size={18} /></Link></div></div>}
  </>;
}
