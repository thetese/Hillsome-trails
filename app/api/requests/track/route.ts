import { paymentsReady,type BookingTerms,type Payment } from '@/lib/booking-features';
import { database, errorResponse, hash, jsonBody, rateKey, rpc, sameOrigin, ServiceError } from '@/lib/requests-server';

export async function POST(request: Request) {
  try {
    sameOrigin(request);
    const body = await jsonBody(request);
    if (!/^HT-[\dA-F]{12}$/.test(body.reference || '') || !/^[\da-f]{64}$/i.test(body.code || '')) throw new ServiceError('Please check your reference and private tracking code.', 400);
    await rpc('hillsome_rate_limit', { p_key: rateKey(request, 'track'), p_limit: 30, p_seconds: 60 });
    const rows = await database<Record<string, unknown>[]>(`hillsome_requests?reference=eq.${encodeURIComponent(body.reference)}&tracking_hash=eq.${hash(body.code.toLowerCase())}&select=id,reference,status,created_at,updated_at,public_note,quote_amount,quote_currency,quote_details`);
    if (!rows.length) throw new ServiceError('No request matches those details. Please check both codes.', 404);
    const row=rows[0];
    const [terms,payments]=await Promise.all([database<BookingTerms[]>(`hillsome_booking_terms?request_id=eq.${row.id}&select=version,deposit,terms,due,accepted_version`),database<Payment[]>(`hillsome_payments?request_id=eq.${row.id}&select=id,amount,currency,status,created_at,paid_at&order=created_at.desc`)]);
    const {id,...safe}=row;
    return Response.json({...safe,booking_terms:terms[0]||null,payments,payment_enabled:paymentsReady()}, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) { return errorResponse(error); }
}
