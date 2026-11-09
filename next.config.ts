import type { NextConfig } from 'next';
import { tours } from './lib/tours';
const config: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    const catalogue = tours.filter(tour => !tour.sample && !tour.bookingPortal).map(tour => ({ source: `/index.php/${tour.sourcePath}`, destination: `/tours/${tour.slug}`, permanent: true }));
    return [
      ...catalogue,
      { source: '/index.php/gorilla-experience-4-days', destination: '/tours/best-of-volcanoes', permanent: true },
      { source: '/index.php/accessibility-sample-tours', destination: '/accessible-travel', permanent: true },
      { source: '/index.php/day-tours', destination: '/tours?collection=day', permanent: true },
      { source: '/index.php/multi-day-tours', destination: '/tours?collection=multi-day', permanent: true },
      { source: '/index.php/special-tours', destination: '/tours?collection=luxury', permanent: true },
      { source: '/index.php/cultural-day-rwanda', destination: '/plan?mode=enquiry', permanent: true }, { source: '/index.php/ras-rwanda-immersion-trip-hillsome-trails', destination: '/community', permanent: true },
    ];
  },
};
export default config;
