import {errorResponse,jsonBody,sameOrigin,rpc,rateKey,ServiceError,database} from '@/lib/requests-server';import {privateRequest,paymentsReady,flutterwave,validUUID} from '@/lib/booking-features';
export async function POST(request:Request){try{sameOrigin(request);const b=await jsonBody(request);await rpc('hillsome_rate_limit',{p_key:rateKey(request,'payment-check'),p_limit:10,p_seconds:60});if(!paymentsReady()||!/^\d+$/.test(String(b.transaction_id)))throw new ServiceError('Please check payment status with Hillsome Trails team.',400);
 const row=await privateRequest(b),verified=await flutterwave(`transactions/${b.transaction_id}/verify`),id=String(verified.tx_ref||'').replace(/^HTPAY-/,'');
 if(!validUUID(id))throw new ServiceError('Payment does not match this booking.',400);
 const payments=await database<{id:string}[]>(`hillsome_payments?id=eq.${id}&request_id=eq.${row.id}&select=id`);if(!payments.length||verified.status!=='successful')throw new ServiceError('Payment is not yet verified.',409);
 await rpc('hillsome_settle_payment',{p_id:id,p_provider:String(verified.id),p_amount:Number(verified.amount),p_currency:verified.currency});return Response.json({paid:true});
}catch(e){return errorResponse(e);}}
