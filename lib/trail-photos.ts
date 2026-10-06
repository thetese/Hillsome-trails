export type TrailPhoto = { image: string; alt: string; width: number; height: number };

// Photographs supplied by Hillsome Trails. Describe only what is visible.
export const suppliedPhotos: readonly TrailPhoto[] = [
  { image: 'hillsome-safari-vehicles-savannah.webp', alt: 'Hillsome Trails safari vehicles on an open savannah track', width: 1600, height: 1200 },
  { image: 'hillsome-giraffes-zebra.webp', alt: 'Giraffes and a zebra among savannah grasses and trees', width: 1279, height: 1600 },
  { image: 'hillsome-lake-sunset.webp', alt: 'Golden sunset reflected across a lake beneath rolling hills', width: 1600, height: 1200 },
  { image: 'hillsome-inyambo-cattle.webp', alt: 'A visitor beside traditional long-horned Inyambo cattle', width: 1200, height: 1600 },
  { image: 'hillsome-travellers-safari.webp', alt: 'Two travellers standing between Hillsome Trails safari vehicles', width: 1600, height: 1200 },
  { image: 'hillsome-forest-bird.webp', alt: 'A colourful bird perched on a branch among forest foliage', width: 1217, height: 1522 },
  { image: 'hillsome-schoolchildren.webp', alt: 'Three schoolchildren in uniform holding cards', width: 1200, height: 1600 },
  { image: 'hillsome-warthog.webp', alt: 'A warthog grazing in green grass beneath trees', width: 1280, height: 1600 },
  { image: 'hillsome-safari-vehicles-city.webp', alt: 'Hillsome Trails safari vehicles parked outside a building', width: 1600, height: 1200 },
  { image: 'hillsome-savannah-landscape.webp', alt: 'Open savannah and rolling hills beneath a blue sky', width: 1599, height: 1600 },
];

export const galleryPhotos: readonly TrailPhoto[] = [
  ...suppliedPhotos,
  { image: 'hero.webp', alt: 'Mountain gorilla in Rwanda’s lush forest', width: 4, height: 3 },
  { image: 'D61A4530.webp', alt: 'Wildlife in Akagera National Park', width: 4, height: 3 },
  { image: 'nyungwe-canopy.webp', alt: 'Canopy walkway above Nyungwe rainforest', width: 4, height: 3 },
  { image: 'kivu-shore.webp', alt: 'An island surrounded by the calm waters of Lake Kivu', width: 4, height: 3 },
  { image: 'cultural-heritage.webp', alt: 'Rwandan cultural heritage', width: 4, height: 3 },
  { image: 'StoryKast2.webp', alt: 'Kigali, the home base of Hillsome Trails', width: 4, height: 3 },
  { image: 'rwanda-hills.webp', alt: 'A road leading towards Rwanda’s volcanic mountains', width: 4, height: 3 },
  { image: 'nyungwe-forest.webp', alt: 'Mist above the green hills of Nyungwe rainforest', width: 4, height: 3 },
];

export const destinationPhotos: Record<string, readonly TrailPhoto[]> = {
  akagera: suppliedPhotos.filter(photo => ['hillsome-savannah-landscape.webp', 'hillsome-giraffes-zebra.webp', 'hillsome-warthog.webp'].includes(photo.image)),
  culture: [suppliedPhotos[3], { image: 'cultural-heritage.webp', alt: 'Rwandan cultural heritage', width: 4, height: 3 }],
};
