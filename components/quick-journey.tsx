import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { Text } from '@/components/language';
import { tours } from '@/lib/tours';

const recommendedIds = [
  'gorilla-trekking',
  'akagera-in-a-day',
  'best-of-rwanda',
  'best-of-lake-kivu',
  'kigali-discovery',
];
const recommendedTours = recommendedIds.flatMap(id => {
  const tour = tours.find(item => item.slug === id);
  return tour ? [tour] : [];
});

/**
 * Lightweight, no-JavaScript starting point. The GET request carries only
 * journey choices, dates and group size; personal contact details stay in the
 * privacy-aware planner and are never placed in a URL.
 */
export function QuickJourneyStart() {
  return <section className="quick-journey-shell" aria-labelledby="quick-journey-heading">
    <div className="quick-journey-intro">
      <span className="eyebrow"><Text>YOUR TRIP STARTS HERE</Text></span>
      <h2 id="quick-journey-heading"><Text>A few details.</Text> <em><Text>A journey made for you.</Text></em></h2>
      <p><Text>Choose a place, a date or simply an idea. Our team will check the details and reply with a personal quotation.</Text></p>
    </div>
    <form action="/plan" method="get" className="quick-journey-form" aria-label="Start a Rwanda tour enquiry">
      <input type="hidden" name="mode" value="enquiry" />
      <label className="quick-journey-field quick-journey-destination">
        <span><Text>My journey</Text></span>
        <select name="tour" defaultValue="" aria-label="Preferred Rwanda journey">
          <option value="">Tailor-made Rwanda</option>
          {recommendedTours.map(tour => <option key={tour.slug} value={tour.slug}>{tour.title}</option>)}
        </select>
      </label>
      <label className="quick-journey-field">
        <span><Text>From</Text></span>
        <input type="date" name="start" aria-label="Preferred start date" />
      </label>
      <label className="quick-journey-field">
        <span><Text>Until</Text></span>
        <input type="date" name="end" aria-label="Preferred end date" />
      </label>
      <label className="quick-journey-field quick-journey-travellers">
        <span><Text>Travellers</Text></span>
        <input type="number" name="guests" min={1} max={50} defaultValue={2} aria-label="Number of travellers" />
      </label>
      <button className="button quick-journey-submit" type="submit"><Text>Start planning</Text><ArrowUpRight size={18} aria-hidden="true" /></button>
    </form>
    <p className="quick-journey-disclaimer"><CalendarDays size={14} aria-hidden="true" /><Text>This starts an enquiry, not a confirmed booking. Dates and permits are checked personally.</Text></p>
  </section>;
}

export function QuickTourRequest({ tourSlug }: { tourSlug: string }) {
  return <form className="tour-quick-request" method="get" action="/plan" aria-label="Ask about dates for this journey">
    <input type="hidden" name="tour" value={tourSlug} />
    <input type="hidden" name="mode" value="reservation" />
    <div className="tour-quick-heading"><CalendarDays size={18} aria-hidden="true" /><strong><Text>Have travel dates in mind?</Text></strong></div>
    <div className="tour-quick-fields">
      <label><Text>Preferred start</Text><input type="date" name="start" required aria-label="Preferred departure date" /></label>
      <label><Text>Travellers</Text><input type="number" name="guests" min={1} max={50} defaultValue={2} required aria-label="Number of travellers" /></label>
    </div>
    <button className="button tour-quick-submit" type="submit"><Text>Ask about these dates</Text><ArrowUpRight size={17} aria-hidden="true" /></button>
    <p><Text>We will check availability before confirming any reservation.</Text></p>
  </form>;
}
