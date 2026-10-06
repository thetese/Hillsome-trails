import {database,requireStaff,jsonBody,sameOrigin,rpc,errorResponse,ServiceError} from '@/lib/requests-server';
import {realDate,today} from '@/lib/booking-features';import {tours} from '@/lib/tours';
export async function GET(){try{await requireStaff();return Response.json(await database(`hillsome_departures?day=gte.${today()}&order=day.asc&limit=500`),{headers:{'Cache-Control':'no-store'}});}catch(e){return errorResponse(e);}}
export async function POST(request:Request){try{sameOrigin(request);const staff=await requireStaff(),b=await jsonBody(request);
 if(!tours.some(t=>t.slug===b.tour)||!realDate(b.day)||b.day<today()||!Number.isInteger(b.capacity)||b.capacity<1||b.capacity>50||typeof b.closed!=='boolean'||(b.expected!==null&&!Number.isFinite(Date.parse(b.expected))))throw new ServiceError('Please check the departure date and capacity.',400);
 await rpc('hillsome_save_departure',{p_actor:staff.id,p_tour:b.tour,p_day:b.day,p_capacity:b.capacity,p_closed:b.closed,p_expected:b.expected});return Response.json({saved:true});
}catch(e){return errorResponse(e);}}
