import type { MetadataRoute } from 'next';
import { tours } from '@/lib/tours';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/tours', '/rwanda', '/about', '/community', '/accessible-travel', '/plan', '/contact', '/booking-guide', '/privacy', ...tours.map(tour => `/tours/${tour.slug}`)];
  return pages.map(path => ({ url: `${siteUrl}${path}`, changeFrequency: 'monthly', priority: path === '' ? 1 : path.startsWith('/tours/') ? 0.7 : 0.8 }));
}
