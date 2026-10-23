import 'server-only';
import { createHash, createHmac } from 'node:crypto';
import { cookies } from 'next/headers';
import type { RequestDraft, RequestStatus } from './request-validation';

export type SavedRequest = { id: string; reference: string; payload: RequestDraft; status: RequestStatus; created_at: string; updated_at: string; public_note: string; internal_note: string; quote_amount: number | null; quote_currency: string; quote_details: string; availability_checked: boolean; customer_accepted: boolean };
export class ServiceError extends Error { constructor(message: string, public status = 503) { super(message); } }
export function requestsReady() { return Boolean(process.env.SUPABASE_URL && (process.env.SUPABASE_SERVICE_ROLE_KEY || (process.env.SUPABASE_REQUESTS_PROXY && process.env.SUPABASE_PUBLISHABLE_KEY)) && (process.env.REQUEST_TOKEN_SECRET?.length || 0) >= 32); }
function config() {
  if (!requestsReady()) throw new ServiceError('Online submission is currently unavailable. Please contact Hillsome Trails team by email or WhatsApp.');
  return { url: process.env.SUPABASE_URL!.replace(/\/$/, ''), key: process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY! };
}
export function hash(value: string) { return createHash('sha256').update(value).digest('hex'); }
export function trackingCode(id: string) { return createHmac('sha256', process.env.REQUEST_TOKEN_SECRET!).update(`track:${id}`).digest('hex'); }
export async function database<T>(path: string, options: RequestInit = {}): Promise<T> {
  const { url, key } = config();
  const proxy = process.env.SUPABASE_REQUESTS_PROXY;
  const response = proxy ? await fetch(proxy, { method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(12000), headers: { 'Content-Type': 'application/json', 'x-hillsome-key': process.env.REQUEST_TOKEN_SECRET! }, body: JSON.stringify({ path, method: options.method || 'GET', body: options.body ? JSON.parse(String(options.body)) : null, prefer: new Headers(options.headers).get('prefer') || '' }) }) : await fetch(`${url}/rest/v1/${path}`, { ...options, cache: 'no-store', signal: AbortSignal.timeout(12000), headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...options.headers } });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    if (error.message === 'rate_limit') throw new ServiceError('Too many attempts. Please wait before trying again.', 429);
    if (error.message === 'request_conflict') throw new ServiceError('This request has changed. Refresh and try again.', 409);
    const publicErrors:Record<string,[string,number]>={departure_full:['This departure no longer has enough capacity.',409],capacity_below_bookings:['Capacity cannot be less than confirmed travellers.',409],payment_in_progress:['A pending or paid deposit locks this quotation and its terms.',409],payment_not_ready:['The booking must be confirmed with current accepted terms before payment.',409],deposit_already_paid:['Your deposit has already been received.',409],payment_mismatch:['The verified payment does not match the agreed deposit.',400],invalid_terms:['Check the quotation, deposit and deadline.',400],newsletter_token_invalid:['This email link is invalid. Request a new one.',400],newsletter_token_expired:['This email link has expired. Request a new one.',400]};
    if(publicErrors[error.message])throw new ServiceError(...publicErrors[error.message]);
    if (error.message === 'invalid_transition') throw new ServiceError('Check the status, quotation and availability confirmation.', 400);
    console.error('request_database_error', { status: response.status, code: error.code });
    throw new ServiceError('We could not complete this request. Please try again or contact Hillsome Trails team.');
  }
  if (response.status === 204) return undefined as T;
  return response.json();
}
export async function rpc<T>(name: string, values: Record<string, unknown>): Promise<T> { return database<T>(`rpc/${name}`, { method: 'POST', body: JSON.stringify(values) }); }
export function rateKey(request: Request, action: string) {
  // Vercel overwrites this header; raw IPs are never saved in the database.
  const ip = request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  return createHmac('sha256', process.env.REQUEST_TOKEN_SECRET!).update(`${action}:${ip}`).digest('hex');
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  const target = new URL(request.url);
  const host = request.headers.get('host') || target.host;
  let source: URL | null = null;
  try { source = origin ? new URL(origin) : null; } catch { /* Reject malformed origins below. */ }
  if (!source || source.host !== host || source.protocol !== target.protocol) throw new ServiceError('Please submit this request from the website.', 403);
}
export async function jsonBody(request: Request) {
  if (!request.headers.get('content-type')?.includes('application/json')) throw new ServiceError('Please send a valid request.', 400);
  const body = await request.text();
  if (body.length > 12000) throw new ServiceError('Your request is too long.', 413);
  try { const parsed = JSON.parse(body); if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error(); return parsed; } catch { throw new ServiceError('Please check your request.', 400); }
}
export function errorResponse(error: unknown) {
  const status = error instanceof ServiceError ? error.status : error instanceof Error && error.name === 'RequestValidationError' ? 400 : 503;
  const message = status === 503 && !(error instanceof ServiceError) ? 'We could not complete this request. Please try again or contact Hillsome Trails team.' : error instanceof Error ? error.message : 'Please try again.';
  return Response.json({ error: message }, { status, headers: { 'Cache-Control': 'no-store' } });
}
export async function staffForToken(token: string) {
  const { url, key } = config();
  const response = await fetch(`${url}/auth/v1/user`, { cache: 'no-store', signal: AbortSignal.timeout(10000), headers: { apikey: process.env.SUPABASE_PUBLISHABLE_KEY || key, Authorization: `Bearer ${token}` } });
  if (!response.ok) return null;
  const user = await response.json();
  if (!/^[\da-f-]{36}$/i.test(user.id || '')) return null;
  const staff = await database<{ user_id: string; enabled: boolean }[]>(`hillsome_staff?user_id=eq.${user.id}&enabled=eq.true&select=user_id,enabled`);
  return staff.length ? { id: user.id, email: String(user.email || '') } : null;
}
export async function currentStaff() {
  if (!requestsReady()) return null;
  const token = (await cookies()).get('hillsome_staff_session')?.value;
  if (!token) return null;
  const sessions = await database<{ user_id: string }[]>(`hillsome_staff_sessions?token_hash=eq.${hash(token)}&expires_at=gt.${encodeURIComponent(new Date().toISOString())}&select=user_id`);
  if (!sessions.length) return null;
  const staff = await staffForToken(token);
  return staff?.id === sessions[0].user_id ? staff : null;
}
export async function requireStaff() { const staff = await currentStaff(); if (!staff) throw new ServiceError('Please sign in with an authorised staff account.', 401); return staff; }
