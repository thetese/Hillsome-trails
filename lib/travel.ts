import type { TourSummary } from './tour-types';

export const priceChecked = '2026-10-06';
export const feeSources = {
  gorillas: 'https://visitrwanda.com/come-visit-the-gorillas/',
  permits: 'https://visitrwandabookings.rdb.rw/',
  akagera: 'https://visitakagera.org/wp-content/uploads/2026/07/Akagera-NP-Pricing-List-2026-2027-2.pdf',
  nyungwe: 'https://visitnyungwe.org/wp-content/uploads/sites/5/2025/02/2025-2026-Activity-Prices-in-Nyungwe-National-Park.pdf',
  weather: 'https://visitrwanda.com/facts/weather/',
};
export const parkFees = { gorilla: 1500, akagera: 100, nyungwe: 100, chimpanzee: 150, canopy: 40 } as const;
export function feeHint(tour: TourSummary) {
  const route = `${tour.title} ${tour.place} ${tour.highlights.join(' ')}`.toLowerCase();
  if (route.includes('gorilla')) return { label: 'Gorilla permit · USD 1,500 pp', detail: 'Permit only; full journey quoted separately.' };
  if (route.includes('akagera')) return { label: 'Park entry · USD 100 pp', detail: 'International adult reference; transport and activities extra.' };
  if (route.includes('nyungwe')) return { label: 'Park entry · USD 100 pp', detail: 'International adult reference; trekking and activities extra.' };
  return { label: 'Explore your travel budget', detail: 'Compare costs before requesting a personal quote.' };
}
export const practical = {
  volcanoes: { pace: 'Forest trekking · variable to strenuous', terrain: 'Steep slopes, mud and highland terrain. Trek length depends on the gorilla family’s location; tell us about your fitness and support needs before booking.', timing: 'Allow an early park briefing and a flexible day. Gorilla trekking is for visitors aged 15 and over, with permits checked for your chosen date.', packing: 'Sturdy hiking boots, long trousers and sleeves, a rain layer, gloves and drinking water.', map: 'Volcanoes National Park Rwanda', source: feeSources.gorillas },
  akagera: { pace: 'Mostly vehicle-based · optional walking', terrain: 'Expect long periods in a safari vehicle and uneven park roads. Boat boarding and conservation walks need a separate access discussion.', packing: 'Sun protection, binoculars, a light nature-blended layer. Avoid black and blue clothes, as they attract flies. Carry refillable drinking-water bottles, as disposable plastic bottles are not allowed in the park. Drinking water will always be available in the car.', map: 'Akagera National Park Rwanda', source: 'https://visitakagera.org/day-visitors/' },
  nyungwe: { pace: 'Forest walking · moderate to strenuous', terrain: 'Rainforest trails can be steep, muddy and slippery. Chimpanzee trekking involves a variable hike; the canopy walkway adds height and exposed bridges.', timing: 'Reserve trekking activities in advance and agree the meeting point and early start with Hillsome Trails team. Park entry is additional to chimpanzee and canopy activity fees.', packing: 'Hiking boots, waterproof clothing, long trousers, a warm layer and a small daypack.', map: 'Nyungwe National Park Rwanda', source: 'https://visitnyungwe.org/day-visitors/' },
  'lake-kivu': { pace: 'Flexible pace · optional active days', terrain: 'Lakeside relaxation can be combined with walks or boat trips. Check steps, shoreline access, boat boarding and life jackets with Hillsome Trails team.', timing: 'Leave space between longer road transfers. Discuss the location of your hotel and which boat, island or walking activities you would like included.', packing: 'Sun protection, comfortable shoes, a light layer and a waterproof pouch for boat trips.', map: 'Lake Kivu Rwanda', source: 'https://visitrwanda.com/destinations/lake-kivu/' },
  culture: { pace: 'Gentle to moderate · flexible walking', terrain: 'Museum grounds, markets and community visits have different surfaces and steps. Discuss pacing, interpretation and access before fixing your route.', timing: 'Agree opening times and community visits before travelling. Ask permission before photographs and follow your guide’s advice at memorial sites.', packing: 'Comfortable walking shoes, modest clothing, sun protection and a reusable water bottle.', map: 'Kings Palace Museum Nyanza Rwanda', source: 'https://visitrwanda.com/interests/culture-and-heritage/' },
  kigali: { pace: 'Gentle to moderate · city walking', terrain: 'Kigali is hilly. Combine driving and shorter walks to suit your pace, and discuss access at museums, cafés and markets.', timing: 'Plan around arrival times and opening hours. A guided city visit can include history, food, galleries and neighbourhoods according to your interests.', packing: 'Comfortable walking shoes, a light rain layer, sun protection and drinking water.', map: 'Kigali Rwanda', source: 'https://visitrwanda.com/destinations/kigali/' },
};
export type PracticalKey = keyof typeof practical;
export function tourPlaces(tour: TourSummary): PracticalKey[] {
  const route = `${tour.title} ${tour.place} ${tour.highlights.join(' ')}`.toLowerCase();
  const places: PracticalKey[] = [];
  if (/gorilla|volcano|musanze|golden monkey|bisoke/.test(route)) places.push('volcanoes');
  if (/akagera|safari/.test(route)) places.push('akagera');
  if (/nyungwe|chimpanzee|canopy/.test(route)) places.push('nyungwe');
  if (/kivu|lake/.test(route)) places.push('lake-kivu');
  if (/heritage|culture|cultural|nyanza|huye/.test(route)) places.push('culture');
  if (!places.length || /kigali/.test(route)) places.push('kigali');
  return places;
}
export function calculateParkFees(input: { travellers: number; gorilla: number; akagera: number; nyungwe: boolean; chimpanzee: boolean; canopy: boolean }) {
  const entryAndTrekking = input.travellers * (input.gorilla * parkFees.gorilla + input.akagera * parkFees.akagera + (input.nyungwe || input.chimpanzee || input.canopy ? parkFees.nyungwe : 0) + (input.chimpanzee ? parkFees.chimpanzee : 0));
  // Nyungwe's published tariff charges a solo canopy visitor for two participants.
  const canopyCharge = input.canopy ? Math.max(2, input.travellers) * parkFees.canopy : 0;
  return entryAndTrekking + canopyCharge;
}
