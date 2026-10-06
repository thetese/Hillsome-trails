import { DestinationGrid, DestinationNavigation } from '@/components/discovery';
import { localizeMetadata } from '@/lib/i18n/metadata';
import { getLanguagePreference } from '@/lib/i18n/server';

import { Text } from '@/components/language';
import Image from '@/components/localized-image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { RwandaMap } from '@/components/rwanda-map';
import { CTA } from '@/components/ui';

export async function generateMetadata() { const {language} = await getLanguagePreference(); return localizeMetadata({ title: 'Rwanda Destinations: Gorillas, Safari & Lake Kivu', description: 'Discover Rwanda gorilla trekking in Volcanoes, Big Five safaris in Akagera, Nyungwe chimpanzee trekking, Lake Kivu boat tours and Kigali cultural experiences.' },language,'/rwanda'); }
export default function Page() {
  return <>
    <section className="editorial-intro discovery-intro"><div className="editorial-copy"><span className="eyebrow"><Text>{"THE LAND OF A THOUSAND HILLS"}</Text></span><h1><Text>{"One country."}</Text><br /><Text>{"So many "}</Text><em><Text>{"worlds."}</Text></em></h1><p><Text>{"Follow the landscape from volcanic mountains to open savannah, rainforest and quiet lake shores."}</Text></p><a className="text-link" href="#destinations"><Text>{"Find a place that moves you "}</Text><ArrowUpRight size={18} /></a></div><div className="editorial-photo"><Image src="/images/kivu-shore.webp" alt="An island surrounded by the calm waters of Lake Kivu" fill priority sizes="(max-width:700px) 100vw, 50vw" /><span className="image-caption"><Text>{"LAKE KIVU, RWANDA"}</Text></span></div></section>
    <DestinationNavigation/><section className="section" id="destinations"><div className="section-heading"><div><span className="eyebrow"><Text>{"LET THE LANDSCAPE LEAD"}</Text></span><h2><Text>{"Where will your"}</Text><br /><Text>{"curiosity "}</Text><em><Text>{"take you?"}</Text></em></h2></div><p><Text>{"Get to know each place before choosing a route. Open a guide for experiences, planning ideas and related journeys."}</Text></p></div><DestinationGrid /></section><RwandaMap/><CTA />
  </>;
}
