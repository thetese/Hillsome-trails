import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/staff', '/api/', '/request-status'] }, sitemap: `${siteUrl}/sitemap.xml` };
}
