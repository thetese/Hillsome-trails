import { RequestStatusLookup } from '@/components/request-status';
import { requestsReady } from '@/lib/requests-server';
export const metadata = { title: 'Check your request', robots: { index: false, follow: false } };
export default function Page() { return <section className="section utility-layout"><div><span className="eyebrow">YOUR NEXT STEP</span><h1>A request.<br />A clear <em>next step.</em></h1><p>Use the two codes you received after submitting online to see your status and any quotation from our team.</p><p>For enquiries sent by email or WhatsApp, continue in that conversation.</p></div><RequestStatusLookup online={requestsReady()} /></section>; }
