'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { tours } from '@/lib/tours';
import { TourCard } from './ui';

const categories = ['All experiences', 'Wildlife', 'Primates', 'Culture', 'Discovery'];

export function TourBrowser() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All experiences');
  const [duration, setDuration] = useState('Any duration');
  const results = tours.filter(tour =>
    (category === 'All experiences' || tour.category === category) &&
    (duration === 'Any duration' || (duration === 'Day journeys' ? tour.days === 1 : tour.days > 1)) &&
    `${tour.title} ${tour.place} ${tour.description}`.toLowerCase().includes(query.trim().toLowerCase())
  );
  const hasFilters = query || category !== 'All experiences' || duration !== 'Any duration';
  function reset() { setQuery(''); setCategory('All experiences'); setDuration('Any duration'); }

  return <>
    <div className="journey-tools">
      <div className="search-field">
        <Search size={20} aria-hidden="true" />
        <input aria-label="Search journeys" placeholder="Search a place or experience" value={query} onChange={event => setQuery(event.target.value)} />
        {query && <button className="icon-button" aria-label="Clear search" onClick={() => setQuery('')}><X size={18} /></button>}
      </div>
      <label className="duration-filter">Time to explore<select value={duration} onChange={event => setDuration(event.target.value)}><option>Any duration</option><option>Day journeys</option><option>Multi-day journeys</option></select></label>
    </div>
    <div className="filters" role="group" aria-label="Filter by experience">{categories.map(value => <button aria-pressed={category === value} className={category === value ? 'active' : ''} key={value} onClick={() => setCategory(value)}>{value}</button>)}</div>
    <div className="results-line"><p role="status" aria-live="polite">{results.length} {results.length === 1 ? 'journey' : 'journeys'} to discover</p>{hasFilters && <button className="text-link" onClick={reset}>Clear filters <X size={15} /></button>}</div>
    <div className="tour-grid">{results.map(tour => <TourCard key={tour.slug} tour={tour} />)}</div>
    {!results.length && <div className="empty"><span className="eyebrow">THERE’S ALWAYS ANOTHER TRAIL</span><h2>Let’s find your Rwanda.</h2><p>Try another search, or tell us what you have in mind.</p><div className="empty-actions"><button className="button outline" onClick={reset}>Reset filters</button><Link className="button" href="/plan">Create a personal journey <ArrowUpRight size={18} /></Link></div></div>}
  </>;
}
