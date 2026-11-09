'use client';

import { LocalizedTag } from '@/components/localized-elements';

import { Text, useLanguage } from '@/components/language';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { ReviewScore, useTripadvisorSummary } from '@/components/travel-support';
import { reviewSources, travellerReviews } from '@/lib/reviews';

export function TravellerReviews() {
  const {language} = useLanguage();
  const { count: liveReviewCount } = useTripadvisorSummary();
  const [cardsPerPage, setCardsPerPage] = useState(3);
  const [page, setPage] = useState(0);
  const [instant, setInstant] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [viewportHeight, setViewportHeight] = useState<number>();
  const carousel = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const pageCount = Math.ceil(travellerReviews.length / cardsPerPage);
  const currentPage = page % pageCount;
  const rotating = playing && !hovered && !reducedMotion && inView && documentVisible;
  const pages = Array.from({ length: pageCount }, (_, index) => travellerReviews.slice(index * cardsPerPage, (index + 1) * cardsPerPage));
  const firstDot = Math.max(0, Math.min(currentPage - 2, pageCount - 5));
  const visibleDots = pages.slice(firstDot, firstDot + 5);

  useEffect(() => {
    const activePage = track.current?.children[page];
    if (!(activePage instanceof HTMLElement)) return;
    const measure = () => setViewportHeight(Math.ceil(activePage.getBoundingClientRect().height));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(activePage);
    return () => observer.disconnect();
  }, [page, cardsPerPage, language]);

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
      <div><span className="eyebrow"><Text>{"STORIES FROM THE TRAIL"}</Text></span><h2 id="reviews-heading"><Text>{"Journeys remembered."}</Text><br /><em><Text>{"Stories shared."}</Text></em></h2></div>
      <p><Text>{"Excerpts and short summaries from "}</Text>{<Text>{liveReviewCount}</Text>}<Text>{" traveller reviews. Read the full stories at their source."}</Text></p>
    </div>
    <ReviewScore/>
    <LocalizedTag as="div" ref={carousel} className="review-carousel" role="region" aria-roledescription="carousel" aria-label="Traveller reviews"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={(event: React.FocusEvent<HTMLElement>) => { if (!(event.target instanceof Element && event.target.closest('[data-rotation-control]'))) setPlaying(false); }}
      onKeyDown={(event: React.KeyboardEvent<HTMLElement>) => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); navigate(currentPage + (event.key === 'ArrowRight' ? 1 : -1)); } }}
      onTouchStart={(event: React.TouchEvent<HTMLElement>) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
      onTouchCancel={() => { touchStart.current = null; }}
      onTouchEnd={(event: React.TouchEvent<HTMLElement>) => { const start = touchStart.current; touchStart.current = null; if (!start) return; const dx = start.x - event.changedTouches[0].clientX; const dy = start.y - event.changedTouches[0].clientY; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) navigate(currentPage + (dx > 0 ? 1 : -1)); }}>
      <div className="review-carousel-toolbar">
        <span className="review-page-count" aria-live={playing ? 'off' : 'polite'}>{<Text>{currentPage + 1}</Text>}<Text>{" / "}</Text>{<Text>{pageCount}</Text>}<span><Text>{" · "}</Text>{<Text>{liveReviewCount}</Text>}<Text>{" traveller stories"}</Text></span></span>
        <div className="review-carousel-buttons">
          <LocalizedTag as="button" type="button" data-rotation-control aria-label={playing && !reducedMotion ? 'Pause automatic reviews' : 'Play automatic reviews'} disabled={reducedMotion} onClick={() => setPlaying(value => !value)}>{<Text>{playing && !reducedMotion ? <Pause size={17} /> : <Play size={17} />}</Text>}<span>{<Text>{reducedMotion ? 'Manual playback' : playing ? 'Pause' : 'Play'}</Text>}</span></LocalizedTag>
          <LocalizedTag as="button" type="button" aria-label="Previous reviews" onClick={() => navigate(currentPage - 1)}><ArrowLeft size={19} /></LocalizedTag>
          <LocalizedTag as="button" type="button" aria-label="Next reviews" onClick={() => navigate(currentPage + 1)}><ArrowRight size={19} /></LocalizedTag>
        </div>
      </div>
      <div className="review-carousel-viewport" id="review-slides" aria-live={rotating ? 'off' : 'polite'} style={{ height: viewportHeight }}>
        <div ref={track} className={`review-carousel-track${instant || reducedMotion ? ' instant' : ''}`} style={{ transform: `translateX(-${page * 100}%)` }}
          onTransitionEnd={event => { if (event.target === event.currentTarget && page === pageCount) { setInstant(true); setPage(0); } }}>
          {<Text>{[...pages, pages[0]].map((reviews, index) => <LocalizedTag as="div" className="review-carousel-page" key={index} role="group" aria-roledescription="slide" aria-label={`${index % pageCount + 1} of ${pageCount}`} aria-hidden={index !== page} inert={index !== page} style={{ gridTemplateColumns: `repeat(${cardsPerPage}, minmax(0, 1fr))` }}>
            {<Text>{reviews.map(review => <figure className="traveller-review" key={`${review.platform}-${review.author}`}>
              <span className="review-platform"><LocalizedTag as="img" className={`review-platform-logo ${review.platform.toLowerCase()}`} src={`/review-platforms/${review.platform.toLowerCase()}.svg`} alt={review.platform} width={review.platform === 'Google' ? 74 : 118} height={25} /><span>{<Text>{review.quote ? language === 'en' ? 'Review excerpt' : 'Translated review excerpt' : language === 'en' ? 'Review summary' : 'Translated review summary'}</Text>}</span></span>
              {<Text>{review.quote ? <blockquote><Text>{"“"}</Text>{<Text>{review.quote}</Text>}<Text>{"”"}</Text></blockquote> : <p className="review-summary">{<Text>{review.summary}</Text>}</p>}</Text>}
              <figcaption><strong>{<Text>{review.author}</Text>}</strong>{<Text>{review.date && <time dateTime={review.date}>{<Text>{review.dateLabel}</Text>}</time>}</Text>}</figcaption>
              <LocalizedTag as="a" className="text-link" href={review.source} target="_blank" rel="noopener noreferrer" aria-label={`Read ${review.author}’s review on ${review.platform} (opens in a new tab)`}><Text>{"Read full review "}</Text><ArrowUpRight size={16} /></LocalizedTag>
            </figure>)}</Text>}
          </LocalizedTag>)}</Text>}
        </div>
      </div>
      <LocalizedTag as="div" className="review-carousel-dots" aria-label="Choose review slide">
        {visibleDots.map((_, offset) => { const index = firstDot + offset; return <LocalizedTag as="button" key={index} type="button" aria-label={`Show review slide ${index + 1}`} aria-current={index === currentPage ? 'true' : undefined} onClick={() => navigate(index)}><span /></LocalizedTag>; })}
      </LocalizedTag>
    </LocalizedTag>
    <div className="review-source-links">
      <LocalizedTag as="a" className="text-link" href={reviewSources.google} target="_blank" rel="noopener noreferrer" aria-label="See more Google reviews (opens in a new tab)"><LocalizedTag as="img" className="review-platform-logo google" src="/review-platforms/google.svg" alt="Google" width={74} height={25} /><Text>{" More reviews "}</Text><ArrowUpRight size={16} /></LocalizedTag>
      <LocalizedTag as="a" className="text-link" href={reviewSources.tripadvisor} target="_blank" rel="noopener noreferrer" aria-label="See more Tripadvisor reviews (opens in a new tab)"><LocalizedTag as="img" className="review-platform-logo tripadvisor" src="/review-platforms/tripadvisor.svg" alt="Tripadvisor" width={118} height={25} /><Text>{" More reviews "}</Text><ArrowUpRight size={16} /></LocalizedTag>
    </div>
  </section>;
}
