import 'server-only';
import { database, requestsReady } from '@/lib/requests-server';

export type JournalCategory = 'Destinations' | 'Travel stories' | 'Community & conservation' | 'Hillsome news' | 'Travel advice';
export type JournalPost = {
  id?: string; slug: string; title: string; excerpt: string; body: string;
  category: JournalCategory; cover_image: string; image_alt: string; author: string;
  status: 'draft' | 'published'; featured: boolean; published_at: string | null;
  seo_title: string; seo_description: string; created_at?: string; updated_at?: string;
};
export const journalCategories: JournalCategory[] = ['Destinations', 'Travel stories', 'Community & conservation', 'Hillsome news', 'Travel advice'];

// Editorial launch articles are versioned with the site. Database articles take precedence by slug.
// These are destination features, not fabricated company announcements or first-hand trip reports.
export const launchArticles: JournalPost[] = [
  {
    slug:'the-many-moods-of-rwanda', title:'Rwanda, a thousand hills and a thousand ways to explore',
    excerpt:'From volcanic forests to open savannah and quiet lakeshores, discover how different a journey through Rwanda can feel.',
    body:`A journey across Rwanda is a journey through changing landscapes. Around Volcanoes National Park, mountains rise above farmland and green foothills. Farther east, Akagera opens into a landscape of grassland, wetlands and wildlife. To the west, Lake Kivu brings a gentler rhythm to the days.

## Begin with what moves you
Some travellers dream of seeing mountain gorillas. Others are drawn to birdlife, photography, local food or afternoons spent beside the water. A thoughtful itinerary does not need to do everything. The most memorable route often leaves time to experience one place fully.

## Make room for the journey
Distances on a map do not always reflect the time you will want for stops and experiences. A good route considers road conditions, activity start times, rest and the small moments between destinations.

## Travel with curiosity
Ask questions, listen to local perspectives and choose experiences that respect the places and people you visit. Rwanda has many stories; every visitor has a different way into them.

Explore our destination pages for ideas, then share your interests with the Hillsome Trails team to shape a journey around your pace.`,
    category:'Destinations',cover_image:'/images/rwanda-hills.webp',image_alt:'Green hills and a road winding through Rwanda',
    author:'Hillsome Trails Editorial',status:'published',featured:true,published_at:'2026-10-11T07:00:00Z',
    seo_title:'Discover Rwanda: Forests, Safaris & Lake Kivu',seo_description:'Explore Rwanda beyond a single attraction: mountain forests, Akagera wildlife, Lake Kivu and locally planned travel.'
  },
  {
    slug:'slow-days-on-lake-kivu',title:'The art of slowing down beside Lake Kivu',
    excerpt:'A lakeside interlude can make a Rwanda itinerary feel more balanced, restorative and personal.',
    body:`Lake Kivu has a way of changing the pace of a journey. After early starts and active days, the lake invites a quieter morning, a walk by the shore and time to simply take in the view.

## A different kind of adventure
For some travellers, a boat outing is the highlight. Others prefer photography, lakeside conversation or a meal with a view. Ask your guide about weather, local operators and appropriate safety arrangements before taking to the water.

## Build in breathing room
A night or two beside the lake can create a natural break between Rwanda's national parks. Rather than fitting too many stops into one day, plan enough time for transfers, rest and an unhurried afternoon.

## Connect with place
The shore is home to working communities as well as visitors. Thoughtful travel makes space to appreciate daily life while respecting privacy and local customs.

Explore our Lake Kivu destination guide or ask the team to include a lakeside stay in your proposed itinerary.`,
    category:'Travel stories',cover_image:'/images/kivu-shore.webp',image_alt:'Islands and calm water on Lake Kivu',
    author:'Hillsome Trails Editorial',status:'published',featured:false,published_at:'2026-10-11T07:00:00Z',
    seo_title:'Lake Kivu Travel Inspiration | Hillsome Trails',seo_description:'Discover ideas for a slower Lake Kivu stay with lakeside experiences, thoughtful routing and travel inspiration.'
  },
  {
    slug:'travel-with-community-in-mind', title:'What does meaningful community travel look like?',
    excerpt:'The most rewarding travel begins with listening, respect and genuine local connections.',
    body:`Travel is not only about what we see. It is also about how we meet the people whose home we are visiting. Meaningful community experiences begin with shared expectations and respect.

## Listen before participating
A welcoming visit is one in which local people choose how their culture, stories or work are shared. Ask questions with curiosity and follow the guidance of your hosts.

## Keep benefits clear
If an activity involves a contribution, request clear information about who receives it and how it will be used. Avoid assuming that every community visit is automatically beneficial.

## A photograph is a conversation
Always request permission before photographing people, particularly children. Some moments are better experienced without a camera.

## Small decisions matter
Choosing appropriate local services, allowing sufficient time and being considerate of community schedules can help a visit feel more like an exchange than a performance.

Learn about the Hillsome Trails approach on our Community Impact page. If you would like a community-focused experience, tell us what interests you and we can discuss suitable arrangements.`,
    category:'Community & conservation',cover_image:'/images/community-artisans.webp',image_alt:'Artisans taking part in a community activity in Rwanda',
    author:'Hillsome Trails Editorial',status:'published',featured:false,published_at:'2026-10-11T07:00:00Z',
    seo_title:'Community-Focused Travel in Rwanda | Hillsome Trails',seo_description:'Learn how respectful community visits and locally informed travel can create more meaningful experiences in Rwanda.'
  }
];

function published(post: JournalPost) { return post.status === 'published' && !!post.published_at && new Date(post.published_at).getTime() <= Date.now(); }
export async function publishedJournalPosts(): Promise<JournalPost[]> {
  let stored: JournalPost[] = [];
  if (requestsReady()) {
    try {
      stored = await database<JournalPost[]>('hillsome_journal_posts?status=eq.published&published_at=lte.' + encodeURIComponent(new Date().toISOString()) + '&select=*&order=published_at.desc&limit=100');
    } catch (error) { console.error('journal_public_read_failed', error instanceof Error ? error.name : 'unknown'); }
  }
  const merged = new Map(launchArticles.filter(published).map(post => [post.slug, post]));
  for (const post of stored.filter(published)) merged.set(post.slug, post);
  return [...merged.values()].sort((a, b) => (b.published_at || '').localeCompare(a.published_at || ''));
}
export async function publishedJournalPost(slug: string) {
  const all = await publishedJournalPosts();
  return all.find(post => post.slug === slug) || null;
}
export function journalDate(value: string | null) {
  if (!value) return '';
  return new Intl.DateTimeFormat('en-GB', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(value));
}
