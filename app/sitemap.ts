import type { MetadataRoute } from 'next';
import { tours } from '@/lib/tours';
import { destinations } from '@/lib/discovery';
import { travelArticles } from '@/lib/travel-guide';
import { siteUrl } from '@/lib/site';
import { publishedJournalPosts } from '@/lib/journal';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const journal = await publishedJournalPosts();
  const pages = ['/journal', ...journal.map(post=>'/journal/'+post.slug),'/travel-tools','/social','/reviews','/pricing', '/stays', '/faq', '/travel-guide', '/booking-terms', '/gallery', ...travelArticles.map(a=>`/travel-guide/${a.slug}`), '', '/services', '/tours', '/rwanda', '/about', '/community', '/accessible-travel', '/plan', '/contact', '/booking-guide', '/privacy', ...destinations.map(destination => `/rwanda/${destination.slug}`), ...tours.map(tour => `/tours/${tour.slug}`)];
  return pages.map(path => ({ url: `${siteUrl}${path}`, changeFrequency: 'monthly', priority: path === '' ? 1 : path.startsWith('/tours/') ? 0.7 : 0.8 }));
}
