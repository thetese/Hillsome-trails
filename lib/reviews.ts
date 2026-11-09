// Public review excerpts and clearly labelled summaries, checked on 3 October 2026.
// These are editorial selections, not a live feed or an aggregate rating.
export const tripadvisorReviewCount = 21;

export const reviewSources = {
  tripadvisor: 'https://www.tripadvisor.com/Attraction_Review-g293829-d32709802-Reviews-Hillsome_Trails-Kigali_Kigali_Province.html',
  google: 'https://www.google.com/maps/place/HillsomeTrails/data=!4m7!3m6!1s0x81923a4ac9470829:0xbdd5ca43ffad1840!8m2!3d13.4698446!4d-77.3891548!16s%2Fg%2F11w_h4zcj4!19sChIJKQhHyUo6koERQBit_0PK1b0?authuser=0&hl=en&g_ep=EgoyMDI2MDkzMC4wIJJjKgBIAVAD&rclk=1',
};

export type TravellerReview = {
  author: string;
  platform: 'Google' | 'Tripadvisor';
  quote?: string;
  summary?: string;
  date?: string;
  dateLabel?: string;
  source: string;
};

export const travellerReviews: TravellerReview[] = [
  { author: 'Chad Kitzinger', platform: 'Google', quote: 'Joana was truly exceptional and was a big reason why our trip to Rwanda was so incredible.', source: reviewSources.google },
  { author: 'Mico P', platform: 'Tripadvisor', quote: 'The whole trip was perfectly organized and filled with unforgettable moments.', date: '2025-07-09', dateLabel: '9 July 2025', source: reviewSources.tripadvisor },
  { author: 'Brian S', platform: 'Tripadvisor', quote: 'Claude was very informative and accommodating.', date: '2026-02-16', dateLabel: '16 February 2026', source: reviewSources.tripadvisor },
  { author: 'Jeanne Mitchell', platform: 'Google', summary: 'Praised a personalised itinerary combining gorillas, safari and culture, with excellent accommodation and meals.', source: reviewSources.google },
  { author: 'Uwimpuhwe G', platform: 'Tripadvisor', summary: 'Enjoyed a two-day Akagera safari and felt safe travelling solo with attentive, knowledgeable guides.', date: '2025-10-06', dateLabel: '6 October 2025', source: reviewSources.tripadvisor },
  { author: 'Kankindi C', platform: 'Tripadvisor', summary: 'Highlighted an organised Akagera camping trip, wildlife encounters, good food and a friendly team.', date: '2025-10-04', dateLabel: '4 October 2025', source: reviewSources.tripadvisor },
  { author: 'Jeffrey Lin', platform: 'Google', summary: 'Appreciated Jean Claude and Jojo’s friendly professionalism and cultural knowledge during four days in Rwanda.', source: reviewSources.google },
  { author: 'Alice S', platform: 'Tripadvisor', summary: 'Recommended the Akagera safari, praising Claude’s expertise, humour and warm approach to guiding.', date: '2025-08-28', dateLabel: '28 August 2025', source: reviewSources.tripadvisor },
  { author: 'Threvis N', platform: 'Tripadvisor', summary: 'Valued comfortable transport, attentive organisation and Claude’s skill at finding wildlife in Akagera.', source: reviewSources.tripadvisor },
  { author: 'Chris Jacobs', platform: 'Google', summary: 'Described trusting Joana’s guidance, a moving Kigali visit and a memorable encounter with mountain gorillas.', source: reviewSources.google },
  { author: 'Khalila N', platform: 'Tripadvisor', summary: 'Enjoyed a first wildlife adventure and recommended Claude for his dedication and engaging guidance.', date: '2025-08-31', dateLabel: '31 August 2025', source: reviewSources.tripadvisor },
  { author: 'Aidan V', platform: 'Tripadvisor', summary: 'Praised a journey tailored to personal interests, with community learning and dependable support throughout Rwanda.', date: '2025-06-28', dateLabel: '28 June 2025', source: reviewSources.tripadvisor },
];
