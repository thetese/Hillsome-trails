import { cookies } from 'next/headers';
import { database, errorResponse, hash, jsonBody, rateKey, rpc, sameOrigin, ServiceError, staffForToken } from '@/lib/requests-server';

export async function POST(request: Request) {
  try {
    sameOrigin(request);
    const body = await jsonBody(request);
    if (typeof body.email !== 'string' || typeof body.password !== 'string' || body.email.length > 200 || body.password.length > 1024) throw new ServiceError('Please check your sign-in details.', 400);
    await rpc('hillsome_rate_limit', { p_key: rateKey(request, 'staff-login'), p_limit: 10, p_seconds: 900 });
    const response = await fetch(`${process.env.SUPABASE_URL}/auth/v1/token?grant_type=password`, { method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(12000), headers: { apikey: process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY!, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: body.email.trim(), password: body.password }) });
    if (!response.ok) throw new ServiceError('Sign-in failed. Check your details and staff access.', 401);
    const session = await response.json();
    const staff = session.access_token ? await staffForToken(session.access_token) : null;
    if (!staff) throw new ServiceError('Sign-in failed. Check your details and staff access.', 401);
    const lifetime = Math.min(Number(session.expires_in) || 3600, 3600);
    await database('hillsome_staff_sessions', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ token_hash: hash(session.access_token), user_id: staff.id, expires_at: new Date(Date.now() + lifetime * 1000).toISOString() }) });
    (await cookies()).set('hillsome_staff_session', session.access_token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: Math.min(Number(session.expires_in) || 3600, 3600) });
    return Response.json({ signedIn: true }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) { return errorResponse(error); }
}
export async function DELETE(request: Request) {
  try {
    sameOrigin(request);
    const store = await cookies();
    const token = store.get('hillsome_staff_session')?.value;
    if (token) await database(`hillsome_staff_sessions?token_hash=eq.${hash(token)}`, { method: 'DELETE' });
    store.delete('hillsome_staff_session');
    if (token && process.env.SUPABASE_URL) {
      const response = await fetch(`${process.env.SUPABASE_URL}/auth/v1/logout?scope=local`, { method: 'POST', signal: AbortSignal.timeout(10000), headers: { apikey: process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY!, Authorization: `Bearer ${token}` } });
      if (!response.ok && response.status !== 401) console.error('staff_logout_revoke_failed', { status: response.status });
    }
    return Response.json({ signedIn: false });
  } catch (error) { return errorResponse(error); }
}
