import Link from 'next/link';
import './editor.css';
import { currentStaff, requestsReady } from '@/lib/requests-server';
import { StaffLogin } from '@/components/staff-dashboard';
import { JournalEditor } from '@/components/journal-editor';
export const dynamic = 'force-dynamic';
export const metadata = { title:'Journal publishing | Hillsome Trails',robots:{index:false,follow:false} };
export default async function StaffJournalPage(){
 const staff=await currentStaff();
 return <section className="section staff-page"><Link href="/staff" className="text-link">← Staff workspace</Link><span className="eyebrow" style={{marginTop:25}}>HILLSOME TRAILS EDITORIAL</span><h1>The Journal.<br/><em>Publishing desk.</em></h1>{staff?<JournalEditor staffEmail={staff.email}/>:<StaffLogin online={requestsReady()}/>}</section>;
}
