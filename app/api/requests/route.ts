import { tours } from '@/lib/tours';
import { validateRequest } from '@/lib/request-validation';
import { errorResponse, hash, jsonBody, rateKey, rpc, sameOrigin, ServiceError, trackingCode } from '@/lib/requests-server';

export async function POST(request: Request) {
  try {
    sameOrigin(request);
    const body = await jsonBody(request);
    if (body.website) throw new ServiceError('Please check your request.', 400);
    if (!/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(body.submissionId || '')) throw new ServiceError('Please refresh and try again.', 400);
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Kigali', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    const payload = validateRequest(body.draft, tours.map(t => t.slug), today);
    const code = trackingCode(body.submissionId);
    const reference = `HT-${body.submissionId.replaceAll('-', '').slice(0, 12).toUpperCase()}`;
    const saved = await rpc<{ reference: string }>('hillsome_submit_request', { p_id: body.submissionId, p_reference: reference, p_tracking_hash: hash(code), p_payload_hash: hash(JSON.stringify(payload)), p_payload: payload, p_rate_key: rateKey(request, 'submit') });
    return Response.json({ reference: saved.reference, trackingCode: code, status: 'new' }, { status: 201, headers: { 'Cache-Control': 'no-store' } });
  } catch (error) { return errorResponse(error); }
}
