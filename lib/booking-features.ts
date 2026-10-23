import 'server-only';
import {createHmac,timingSafeEqual} from 'node:crypto';
import {database,hash,ServiceError} from './requests-server';
export type BookingTerms={version:string;deposit:number;terms:string;due:string;accepted_version:string|null};
export type Payment={id:string;request_id:string;amount:number;currency:string;status:string;checkout_url:string|null;created_at:string;paid_at:string|null};
export function validUUID(value:unknown):value is string{return typeof value==='string'&&/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(value);}
export function today(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Kigali',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
export function realDate(value:unknown):value is string{return typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&Number.isFinite(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value;}
export async function privateRequest(body:Record<string,unknown>){
 if(typeof body.reference!=='string'||!/^HT-[\dA-F]{12}$/.test(body.reference)||typeof body.code!=='string'||!/^[\da-f]{64}$/i.test(body.code))throw new ServiceError('Please check your reference and private tracking code.',400);
 const rows=await database<{id:string;reference:string;status:string;updated_at:string;quote_amount:number;quote_currency:string;payload:{email:string;name:string}}[]>(`hillsome_requests?reference=eq.${body.reference}&tracking_hash=eq.${hash(body.code.toLowerCase())}&select=id,reference,status,updated_at,quote_amount,quote_currency,payload`);
 if(!rows.length)throw new ServiceError('No request matches those details. Please check both codes.',404);return rows[0];
}
export function secureEqual(a:string,b:string){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);}
export function newsletterToken(id:string,nonce:string,action:string){return createHmac('sha256',process.env.REQUEST_TOKEN_SECRET!).update(`newsletter:${action}:${id}:${nonce}`).digest('hex');}
export function paymentsReady(){return Boolean(process.env.FLW_SECRET_KEY&&process.env.FLW_SECRET_HASH&&process.env.HILLSOME_PAYMENTS_ENABLED==='true');}
export function emailReady(){return Boolean(process.env.RESEND_API_KEY&&process.env.NEWSLETTER_FROM&&process.env.NEWSLETTER_SEGMENT_ID);}
export async function resend(path:string,body:unknown,method='POST',idempotency?:string){
 if(!process.env.RESEND_API_KEY)throw new ServiceError('Email updates are not yet available. Please contact Hillsome Trails team.');
 const response=await fetch(`https://api.resend.com/${path}`,{method,headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json',...(idempotency?{'Idempotency-Key':idempotency}:{})},...(body===undefined?{}:{body:JSON.stringify(body)}),signal:AbortSignal.timeout(12000),cache:'no-store'});
 if(method==='GET'&&response.status===404)return null;
 if(!response.ok)throw new ServiceError('We could not update your email preferences. Please try again.');return response.json();
}
export async function flutterwave(path:string,body?:unknown){
 const response=await fetch(`https://api.flutterwave.com/v3/${path}`,{method:body?'POST':'GET',headers:{Authorization:`Bearer ${process.env.FLW_SECRET_KEY}`,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(15000),cache:'no-store'});
 const result=await response.json();if(!response.ok||result.status!=='success')throw new ServiceError('The payment provider could not complete this step. Please try again or contact our team.');return result.data;
}
