import {tours} from '@/lib/tours';
import {requestsReady,rpc,errorResponse,ServiceError} from '@/lib/requests-server';
import {realDate,today} from '@/lib/booking-features';
export async function GET(request:Request){try{
 const q=new URL(request.url).searchParams,tour=q.get('tour'),month=q.get('month');
 if(!tours.some(t=>t.slug===tour)||!/^\d{4}-\d{2}$/.test(month||''))throw new ServiceError('Please select a journey and month.',400);
 const from=`${month}-01`;if(!realDate(from)||from<today().slice(0,7)+'-01'||Number(month!.slice(0,4))>Number(today().slice(0,4))+2)throw new ServiceError('Please select a future month.',400);
 const to=new Date(Date.UTC(Number(month!.slice(0,4)),Number(month!.slice(5)),0)).toISOString().slice(0,10);
 if(!requestsReady())return Response.json({connected:false,days:[]},{headers:{'Cache-Control':'no-store'}});
 const days=await rpc('hillsome_departure_capacity',{p_tour:tour,p_from:from,p_to:to});
 return Response.json({connected:true,days},{headers:{'Cache-Control':'no-store'}});
}catch(e){return errorResponse(e);}}
