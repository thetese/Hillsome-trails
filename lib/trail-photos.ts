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

export const additionalPhotos: readonly TrailPhoto[] = [
  {"image":"hillsome-gorilla-resting.webp","alt":"A gorilla resting among ferns and leafy branches","width":1200,"height":1600},
  {"image":"hillsome-young-gorilla.webp","alt":"A young gorilla sitting among green forest plants","width":1152,"height":1536},
  {"image":"hillsome-gorilla-forest.webp","alt":"A gorilla surrounded by lush forest foliage","width":1152,"height":1536},
  {"image":"hillsome-baboons.webp","alt":"Baboons gathered beside trees on dry grassland","width":1600,"height":1067},
  {"image":"hillsome-gorilla-group.webp","alt":"Two gorillas resting together in the forest","width":1152,"height":1536},
  {"image":"hillsome-gorilla-branches.webp","alt":"A gorilla holding a branch among green leaves","width":1200,"height":1600},
  {"image":"hillsome-cow-mountains.webp","alt":"A cow grazing with volcanic mountains in the distance","width":1600,"height":1200},
  {"image":"hillsome-volcanic-landscape.webp","alt":"Green farmland beneath volcanic mountains and a blue sky","width":1600,"height":1200},
  {"image":"hillsome-gorilla-feeding.webp","alt":"A gorilla feeding among green forest leaves","width":1152,"height":1536},
  {"image":"hillsome-forest-flower.webp","alt":"A red flower among forest plants","width":1600,"height":1600},
];

export const galleryPhotos: readonly TrailPhoto[] = [
  ...additionalPhotos,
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
  volcanoes: additionalPhotos.filter(photo => ['hillsome-gorilla-resting.webp', 'hillsome-young-gorilla.webp', 'hillsome-gorilla-group.webp', 'hillsome-volcanic-landscape.webp', 'hillsome-cow-mountains.webp'].includes(photo.image)),
  akagera: suppliedPhotos.filter(photo => ['hillsome-savannah-landscape.webp', 'hillsome-giraffes-zebra.webp', 'hillsome-warthog.webp'].includes(photo.image)).concat(additionalPhotos.filter(photo => photo.image === 'hillsome-baboons.webp')),
  culture: [suppliedPhotos[3], { image: 'cultural-heritage.webp', alt: 'Rwandan cultural heritage', width: 4, height: 3 }],
};
