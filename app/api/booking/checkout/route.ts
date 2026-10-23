import {database,errorResponse,jsonBody,sameOrigin,rpc,rateKey,ServiceError} from '@/lib/requests-server';import {privateRequest,paymentsReady,flutterwave,type Payment} from '@/lib/booking-features';import {siteUrl} from '@/lib/site';
export async function POST(request:Request){try{sameOrigin(request);const b=await jsonBody(request);await rpc('hillsome_rate_limit',{p_key:rateKey(request,'checkout'),p_limit:5,p_seconds:60});
 if(!paymentsReady())throw new ServiceError('Online deposits are not yet enabled. Contact Hillsome Trails team for the agreed payment method.');
 const row=await privateRequest(b),payment=await rpc<Payment>('hillsome_begin_payment',{p_request:row.id});
 if(payment.checkout_url)return Response.json({url:payment.checkout_url});
 const result=await flutterwave('payments',{tx_ref:`HTPAY-${payment.id}`,amount:Number(payment.amount),currency:payment.currency,redirect_url:`${siteUrl}/booking/payment-result`,customer:{email:row.payload.email,name:row.payload.name},customizations:{title:'Hillsome Trails',description:`Agreed deposit for ${row.reference}`}});
 let link:URL;try{link=new URL(result.link);}catch{throw new ServiceError('Could not open secure checkout.');}
 if(link.protocol!=='https:'||link.hostname!=='checkout.flutterwave.com')throw new ServiceError('Could not open secure checkout.');
 await database(`hillsome_payments?id=eq.${payment.id}`,{method:'PATCH',body:JSON.stringify({checkout_url:link.href})});return Response.json({url:link.href});
}catch(e){return errorResponse(e);}}
