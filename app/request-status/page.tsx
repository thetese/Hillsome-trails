import { localizeMetadata } from '@/lib/i18n/metadata';
import { getLanguagePreference } from '@/lib/i18n/server';

import { Text } from '@/components/language';
import { RequestStatusLookup } from '@/components/request-status';
import { requestsReady } from '@/lib/requests-server';
export async function generateMetadata() { const {language} = await getLanguagePreference(); return localizeMetadata({ title: 'Check your request', robots: { index: false, follow: false } },language,'/request-status'); }
export default function Page() { return <section className="section utility-layout"><div><span className="eyebrow"><Text>{"YOUR NEXT STEP"}</Text></span><h1><Text>{"A request."}</Text><br /><Text>{"A clear "}</Text><em><Text>{"next step."}</Text></em></h1><p><Text>{"Use the two codes you received after submitting online to see your status and any quotation from our team."}</Text></p><p><Text>{"For enquiries sent by email or WhatsApp, continue in that conversation."}</Text></p></div><RequestStatusLookup online={requestsReady()} /></section>; }
