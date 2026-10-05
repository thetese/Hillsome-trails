import Link from 'next/link';
import { Accessibility, ArrowUpRight, BedDouble, CarFront, Compass, Heart, Leaf } from 'lucide-react';
import Image from '@/components/localized-image';
import { Text } from '@/components/language';
import { LocalizedTag } from '@/components/localized-elements';
import { destinations, services } from '@/lib/discovery';

const icons = { compass: Compass, car: CarFront, leaf: Leaf, heart: Heart, bed: BedDouble, accessibility: Accessibility };

export function ServiceOverview({ full = false }: { full?: boolean }) {
  return <section className={`section service-overview ${full ? 'service-overview-full' : ''}`} id="services">
    <div className="section-heading">
      <div><span className="eyebrow"><Text>OUR SERVICES</Text></span><h2><Text>Trekking. Safaris. Stays.</Text><br /><em><Text>Every detail, taken care of.</Text></em></h2></div>
      <div><p><Text>Explore Rwanda with gorilla trekking, Big Five safaris, cultural tours and lodges or hotels arranged around your interests.</Text></p>{!full && <Link href="/services" className="text-link"><Text>Discover what we offer</Text><ArrowUpRight size={18} /></Link>}</div>
    </div>
    <div className="service-grid">{services.map(service => {
      const Icon = icons[service.icon as keyof typeof icons];
      return <article key={service.id} id={full ? service.id : undefined} className="service-card">
        <Icon className="service-icon" size={28} strokeWidth={1.4} aria-hidden="true" />
        <h3><Text>{service.title}</Text></h3><p><Text>{full ? service.details : service.summary}</Text></p>
        {full && <ul>{service.highlights.map(item => <li key={item}><Text>{item}</Text></li>)}</ul>}
        <Link className="text-link" href={full ? service.href : `/services#${service.id}`}><Text>{full ? service.link : 'Learn more'}</Text><ArrowUpRight size={17} /></Link>
      </article>;
    })}</div>
  </section>;
}

export function DestinationGrid({ compact = false, exclude }: { compact?: boolean; exclude?: string }) {
  return <div className={compact ? 'discovery-grid' : 'destination-grid'}>{destinations.filter(destination => destination.slug !== exclude).map(destination =>
    <Link href={`/rwanda/${destination.slug}`} className={compact ? 'discovery-card' : 'destination-card'} key={destination.slug}>
      <Image src={`/images/${destination.image}`} alt={destination.imageAlt} fill sizes={compact ? '(max-width: 700px) 50vw, 33vw' : '(max-width:700px) 100vw, 50vw'} />
      <div><span className="eyebrow"><Text>{destination.tag}</Text></span><h3><Text>{destination.title}</Text></h3>{!compact && <p><Text>{destination.summary}</Text></p>}<span className="destination-link"><Text>Explore the guide</Text><ArrowUpRight size={18} /></span></div>
    </Link>
  )}</div>;
}

export function DestinationNavigation({ current }: { current?: string }) {
  return <LocalizedTag as="nav" className="destination-nav" aria-label="Destination guides">
    {destinations.map(destination => <Link key={destination.slug} href={`/rwanda/${destination.slug}`} aria-current={current === destination.slug ? 'page' : undefined}><Text>{destination.title}</Text></Link>)}
  </LocalizedTag>;
}
