import {errorResponse,rpc,ServiceError} from '@/lib/requests-server';import {secureEqual,flutterwave,validUUID,paymentsReady} from '@/lib/booking-features';
export async function POST(request:Request){try{
 if(!paymentsReady()||!secureEqual(request.headers.get('verif-hash')||'',process.env.FLW_SECRET_HASH!))throw new ServiceError('Invalid webhook signature.',401);
 const text=await request.text();if(text.length>50000)throw new ServiceError('Request too large.',413);const body=JSON.parse(text);
 if(body.event!=='charge.completed'||body.data?.status!=='successful')return Response.json({received:true});
 if(!/^\d+$/.test(String(body.data.id)))throw new ServiceError('Invalid transaction.',400);
 const data=await flutterwave(`transactions/${body.data.id}/verify`),id=String(data.tx_ref||'').replace(/^HTPAY-/,'');
 if(data.status!=='successful'||!validUUID(id))throw new ServiceError('Payment is not verified.',400);
 await rpc('hillsome_settle_payment',{p_id:id,p_provider:String(data.id),p_amount:Number(data.amount),p_currency:data.currency});return Response.json({received:true});
}catch(e){return errorResponse(e);}}
