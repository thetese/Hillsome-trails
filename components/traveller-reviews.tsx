import { ArrowUpRight } from 'lucide-react';
import { reviewSources, travellerReviews } from '@/lib/reviews';

export function TravellerReviews() {
  return <section id="reviews" className="section traveller-reviews" aria-labelledby="reviews-heading">
    <div className="section-heading">
      <div><span className="eyebrow">STORIES FROM THE TRAIL</span><h2 id="reviews-heading">In our travellers’<br /><em>own words.</em></h2></div>
      <p>Selected excerpts from traveller reviews on Google and Tripadvisor. Follow the links to read their full stories.</p>
    </div>
    <div className="traveller-review-grid">
      {travellerReviews.map(review => <figure className="traveller-review" key={`${review.platform}-${review.author}`}>
        <span className="review-platform">{review.platform}</span>
        <blockquote>“{review.quote}”</blockquote>
        <figcaption><strong>{review.author}</strong>{review.date && <time dateTime={review.date}>{review.dateLabel}</time>}</figcaption>
        <a className="text-link" href={review.source} target="_blank" rel="noopener noreferrer" aria-label={`Read ${review.author}’s review on ${review.platform} (opens in a new tab)`}>Read on {review.platform} <ArrowUpRight size={16} /></a>
      </figure>)}
    </div>
    <div className="review-source-links">
      <a className="text-link" href={reviewSources.google} target="_blank" rel="noopener noreferrer">See Google reviews <ArrowUpRight size={16} /></a>
      <a className="text-link" href={reviewSources.tripadvisor} target="_blank" rel="noopener noreferrer">See Tripadvisor reviews <ArrowUpRight size={16} /></a>
    </div>
  </section>;
}
