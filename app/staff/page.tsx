import Link from 'next/link';
import { currentStaff, requestsReady } from '@/lib/requests-server';
import { tours } from '@/lib/tours';
import { StaffDashboard, StaffLogin } from '@/components/staff-dashboard';
export const metadata = { title: 'Staff workspace', robots: { index: false, follow: false } };
export default async function Page() { const staff = await currentStaff(); return <section className="section staff-page"><span className="eyebrow">HILLSOME TRAILS</span><h1>Every journey.<br />One <em>enquiry desk.</em></h1><Link className="text-link" href="/staff/journal" style={{display:"inline-flex",marginBottom:24}}>Journal publishing desk →</Link>{staff ? <StaffDashboard email={staff.email} journeys={Object.fromEntries(tours.map(t => [t.slug, t.title]))} /> : <StaffLogin online={requestsReady()} />}</section>; }
