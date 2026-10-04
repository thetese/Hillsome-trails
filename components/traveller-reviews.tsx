'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { reviewSources, travellerReviews } from '@/lib/reviews';

export function TravellerReviews() {
  const [cardsPerPage, setCardsPerPage] = useState(3);
  const [page, setPage] = useState(0);
  const [instant, setInstant] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  const carousel = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);
  const pageCount = Math.ceil(travellerReviews.length / cardsPerPage);
  const currentPage = page % pageCount;
  const rotating = playing && !hovered && !reducedMotion && inView && documentVisible;
  const pages = Array.from({ length: pageCount }, (_, index) => travellerReviews.slice(index * cardsPerPage, (index + 1) * cardsPerPage));

  useEffect(() => {
    const phone = window.matchMedia('(max-width: 700px)');
    const tablet = window.matchMedia('(max-width: 1000px)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const resize = () => {
      setCardsPerPage(phone.matches ? 1 : tablet.matches ? 2 : 3);
      setInstant(true);
      setPage(0);
    };
    const updateMotion = () => setReducedMotion(motion.matches);
    resize();
    updateMotion();
    phone.addEventListener('change', resize);
    tablet.addEventListener('change', resize);
    motion.addEventListener('change', updateMotion);
    return () => {
      phone.removeEventListener('change', resize);
      tablet.removeEventListener('change', resize);
      motion.removeEventListener('change', updateMotion);
    };
  }, []);

  useEffect(() => {
    const node = carousel.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(node);
    const visibility = () => setDocumentVisible(!document.hidden);
    visibility();
    document.addEventListener('visibilitychange', visibility);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', visibility); };
  }, []);

  useEffect(() => {
    if (!instant) return;
    let resetFrame = 0;
    const frame = requestAnimationFrame(() => { resetFrame = requestAnimationFrame(() => setInstant(false)); });
    return () => { cancelAnimationFrame(frame); cancelAnimationFrame(resetFrame); };
  }, [instant]);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => setPage(previous => previous >= pageCount ? 1 : previous + 1), 7000);
    return () => window.clearInterval(timer);
  }, [rotating, pageCount]);

  function navigate(nextPage: number) {
    setPlaying(false);
    setPage((nextPage + pageCount) % pageCount);
  }

  return <section id="reviews" className="section traveller-reviews" aria-labelledby="reviews-heading">
    <div className="section-heading">
      <div><span className="eyebrow">STORIES FROM THE TRAIL</span><h2 id="reviews-heading">Journeys remembered.<br /><em>Stories shared.</em></h2></div>
      <p>Excerpts and short summaries from {travellerReviews.length} traveller reviews. Read the full stories at their source.</p>
    </div>
    <div ref={carousel} className="review-carousel" role="region" aria-roledescription="carousel" aria-label="Traveller reviews"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={event => { if (!(event.target instanceof Element && event.target.closest('[data-rotation-control]'))) setPlaying(false); }}
      onKeyDown={event => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); navigate(currentPage + (event.key === 'ArrowRight' ? 1 : -1)); } }}
      onTouchStart={event => { touchStart.current = event.touches[0].clientX; setPlaying(false); }}
      onTouchEnd={event => { const start = touchStart.current; touchStart.current = null; if (start !== null && Math.abs(start - event.changedTouches[0].clientX) > 40) navigate(currentPage + (start > event.changedTouches[0].clientX ? 1 : -1)); }}>
      <div className="review-carousel-toolbar">
        <span className="review-page-count" aria-live={playing ? 'off' : 'polite'}>{currentPage + 1} / {pageCount}<span> · {travellerReviews.length} traveller stories</span></span>
        <div className="review-carousel-buttons">
          <button type="button" data-rotation-control aria-label={playing && !reducedMotion ? 'Pause automatic reviews' : 'Play automatic reviews'} disabled={reducedMotion} onClick={() => setPlaying(value => !value)}>{playing && !reducedMotion ? <Pause size={17} /> : <Play size={17} />}<span>{reducedMotion ? 'Manual playback' : playing ? 'Pause' : 'Play'}</span></button>
          <button type="button" aria-label="Previous reviews" onClick={() => navigate(currentPage - 1)}><ArrowLeft size={19} /></button>
          <button type="button" aria-label="Next reviews" onClick={() => navigate(currentPage + 1)}><ArrowRight size={19} /></button>
        </div>
      </div>
      <div className="review-carousel-viewport" id="review-slides" aria-live={rotating ? 'off' : 'polite'}>
        <div className={`review-carousel-track${instant || reducedMotion ? ' instant' : ''}`} style={{ transform: `translateX(-${page * 100}%)` }}
          onTransitionEnd={event => { if (event.target === event.currentTarget && page === pageCount) { setInstant(true); setPage(0); } }}>
          {[...pages, pages[0]].map((reviews, index) => <div className="review-carousel-page" key={index} role="group" aria-roledescription="slide" aria-label={`${index % pageCount + 1} of ${pageCount}`} aria-hidden={index !== page} inert={index !== page} style={{ gridTemplateColumns: `repeat(${cardsPerPage}, minmax(0, 1fr))` }}>
            {reviews.map(review => <figure className="traveller-review" key={`${review.platform}-${review.author}`}>
              <span className="review-platform"><img className={`review-platform-logo ${review.platform.toLowerCase()}`} src={`/review-platforms/${review.platform.toLowerCase()}.svg`} alt={review.platform} width={review.platform === 'Google' ? 74 : 118} height={25} /><span>{review.quote ? 'Review excerpt' : 'Review summary'}</span></span>
              {review.quote ? <blockquote>“{review.quote}”</blockquote> : <p className="review-summary">{review.summary}</p>}
              <figcaption><strong>{review.author}</strong>{review.date && <time dateTime={review.date}>{review.dateLabel}</time>}</figcaption>
              <a className="text-link" href={review.source} target="_blank" rel="noopener noreferrer" aria-label={`Read ${review.author}’s review on ${review.platform} (opens in a new tab)`}>Read full review <ArrowUpRight size={16} /></a>
            </figure>)}
          </div>)}
        </div>
      </div>
      <div className="review-carousel-dots" aria-label="Choose review slide">
        {pages.map((_, index) => <button key={index} type="button" aria-label={`Show review slide ${index + 1}`} aria-current={index === currentPage ? 'true' : undefined} onClick={() => navigate(index)}><span /></button>)}
      </div>
    </div>
    <div className="review-source-links">
      <a className="text-link" href={reviewSources.google} target="_blank" rel="noopener noreferrer" aria-label="See more Google reviews (opens in a new tab)"><img className="review-platform-logo google" src="/review-platforms/google.svg" alt="Google" width={74} height={25} /> More reviews <ArrowUpRight size={16} /></a>
      <a className="text-link" href={reviewSources.tripadvisor} target="_blank" rel="noopener noreferrer" aria-label="See more Tripadvisor reviews (opens in a new tab)"><img className="review-platform-logo tripadvisor" src="/review-platforms/tripadvisor.svg" alt="Tripadvisor" width={118} height={25} /> More reviews <ArrowUpRight size={16} /></a>
    </div>
  </section>;
}
