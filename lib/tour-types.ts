export const collections = [
  { id: 'day', title: 'Day tours' }, { id: 'multi-day', title: 'Multi-day tours' },
  { id: 'luxury', title: 'Luxury journeys' }, { id: 'accessible', title: 'Accessible samples' },
  { id: 'group', title: 'Group & purpose' },
] as const;
export type Collection = typeof collections[number]['id'];
export type Tour = {
  slug: string; title: string; place: string; duration: string; days: number;
  collection: Collection; category: string; image: string; imageAlt: string;
  description: string; summary: string; highlights: string[];
  itinerary: { title: string; description: string }[];
  inclusions: string[]; exclusions?: string[]; optional?: string[];
  packageNote?: string; sample?: boolean; sourcePath: string; sourceName: string;
  bookingPortal?: string;
};
export type TourSummary = Pick<Tour, 'slug' | 'title' | 'place' | 'duration' | 'days' | 'collection' | 'category' | 'image' | 'imageAlt' | 'description' | 'highlights' | 'sample' | 'sourceName'>;
export const collectionTitle = (id: Collection) => collections.find(item => item.id === id)!.title;
