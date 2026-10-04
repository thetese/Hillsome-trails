import { database, errorResponse, hash, jsonBody, rateKey, rpc, sameOrigin, ServiceError } from '@/lib/requests-server';

export async function POST(request: Request) {
  try {
    sameOrigin(request);
    const body = await jsonBody(request);
    if (!/^HT-[\dA-F]{12}$/.test(body.reference || '') || !/^[\da-f]{64}$/i.test(body.code || '')) throw new ServiceError('Please check your reference and private tracking code.', 400);
    await rpc('hillsome_rate_limit', { p_key: rateKey(request, 'track'), p_limit: 30, p_seconds: 60 });
    const rows = await database<Record<string, unknown>[]>(`hillsome_requests?reference=eq.${encodeURIComponent(body.reference)}&tracking_hash=eq.${hash(body.code.toLowerCase())}&select=reference,status,created_at,updated_at,public_note,quote_amount,quote_currency,quote_details`);
    if (!rows.length) throw new ServiceError('No request matches those details. Please check both codes.', 404);
    return Response.json(rows[0], { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) { return errorResponse(error); }
}
