import {errorResponse,jsonBody,sameOrigin,rpc,rateKey,ServiceError} from '@/lib/requests-server';import {privateRequest,validUUID} from '@/lib/booking-features';
export async function POST(request:Request){try{sameOrigin(request);const b=await jsonBody(request);await rpc('hillsome_rate_limit',{p_key:rateKey(request,'booking-accept'),p_limit:10,p_seconds:60});
 if(b.consent!==true||!validUUID(b.version)||!Number.isFinite(Date.parse(b.expected)))throw new ServiceError('Please review and accept the quotation and booking terms.',400);
 const row=await privateRequest(b);await rpc('hillsome_accept_terms',{p_request:row.id,p_version:b.version,p_expected:b.expected});return Response.json({accepted:true});
}catch(e){return errorResponse(e);}}
