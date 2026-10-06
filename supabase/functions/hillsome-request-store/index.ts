// Server-to-server bridge. Supabase service credentials remain inside Supabase.
// Only the Next.js server holds the 256-bit shared key. Public callers cannot use it.
declare const Deno: { env: { get(name: string): string | undefined }; serve(handler: (request: Request) => Promise<Response>): void };
const allowed: Record<string, string[]> = {
  hillsome_requests: ['GET'], hillsome_staff: ['GET'], hillsome_staff_sessions: ['GET','POST','DELETE'],
  hillsome_departures:['GET'],hillsome_booking_terms:['GET'],hillsome_payments:['GET','PATCH'],hillsome_subscribers:['PATCH'],
  'rpc/hillsome_departure_capacity':['POST'],'rpc/hillsome_save_departure':['POST'],'rpc/hillsome_save_terms':['POST'],'rpc/hillsome_accept_terms':['POST'],'rpc/hillsome_begin_payment':['POST'],'rpc/hillsome_settle_payment':['POST'],'rpc/hillsome_subscribe':['POST'],'rpc/hillsome_newsletter_action':['POST'],
  'rpc/hillsome_rate_limit': ['POST'], 'rpc/hillsome_submit_request': ['POST'], 'rpc/hillsome_update_request': ['POST'],
};
const digest = async (value: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)))].map(b => b.toString(16).padStart(2,'0')).join('');
Deno.serve(async request => {
  const json = (status: number, message: string) => Response.json({ message }, { status });
  if (request.method !== 'POST') return json(405, 'method_not_allowed');
  const supplied = request.headers.get('x-hillsome-key') || '';
  if (supplied.length < 32 || supplied.length > 256) return json(401, 'unauthorised');
  const url = Deno.env.get('SUPABASE_URL'), key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !key) return json(503, 'unavailable');
  const headers = { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };
  const config = await fetch(`${url}/rest/v1/hillsome_backend_access?select=secret_hash&limit=1`, { headers });
  if (!config.ok) return json(503, 'unavailable');
  const rows = await config.json();
  const expected = rows[0]?.secret_hash || '', actual = await digest(supplied);
  let difference = expected.length ^ actual.length;
  for (let i=0;i<64;i++) difference |= (expected.charCodeAt(i) || 0) ^ actual.charCodeAt(i);
  if (difference !== 0) return json(401, 'unauthorised');
  try {
    const raw = await request.text(); if (raw.length > 20000) return json(413, 'request_too_large');
    const payload = JSON.parse(raw);
    if (typeof payload.path !== 'string' || payload.path.length > 2000 || payload.path.includes('..') || /[\\#\r\n]/.test(payload.path)) return json(400, 'invalid_path');
    const resource = payload.path.split('?')[0];
    if (!allowed[resource]?.includes(payload.method)) return json(403, 'forbidden');
    const response = await fetch(`${url}/rest/v1/${payload.path}`, { method: payload.method, headers: { ...headers, Prefer: typeof payload.prefer === 'string' ? payload.prefer.slice(0,100) : '' }, body: payload.method === 'GET' || payload.method === 'DELETE' ? undefined : JSON.stringify(payload.body) });
    return new Response(response.status === 204 ? null : await response.text(), { status: response.status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  } catch { return json(503, 'unavailable'); }
});

export {};
