import {currentStaff,requestsReady} from '@/lib/requests-server';import {StaffLogin} from '@/components/staff-dashboard';import {StaffDepartures} from '@/components/staff-booking';import {tours} from '@/lib/tours';
export const metadata={title:'Staff departure calendar',robots:{index:false,follow:false}};
export default async function Page(){const staff=await currentStaff();return <section className="section staff-page"><h1>Departure calendar.</h1>{staff?<StaffDepartures journeys={tours.map(t=>({slug:t.slug,title:t.title}))}/>:<StaffLogin online={requestsReady()}/>}</section>;}
