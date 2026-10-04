import { requestStatuses } from '@/lib/request-validation';
import { database, errorResponse, jsonBody, requireStaff, rpc, sameOrigin, ServiceError } from '@/lib/requests-server';

export async function GET(request: Request) {
  try {
    await requireStaff();
    const params = new URL(request.url).searchParams;
    const offset = Math.max(0, Math.min(1000000, Number(params.get('offset')) || 0));
    const status = params.get('status');
    const filter = status && requestStatuses.includes(status as typeof requestStatuses[number]) ? `&status=eq.${status}` : '';
    const rows = await database<unknown[]>(`hillsome_requests?select=id,reference,payload,status,created_at,updated_at,public_note,internal_note,quote_amount,quote_currency,quote_details,availability_checked,customer_accepted&order=created_at.desc,id.desc&limit=51&offset=${Math.floor(offset)}${filter}`);
    return Response.json({ rows: rows.slice(0, 50), hasMore: rows.length > 50 }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) { return errorResponse(error); }
}
export async function PATCH(request: Request) {
  try {
    sameOrigin(request);
    const staff = await requireStaff();
    const body = await jsonBody(request);
    if (!/^[\da-f-]{36}$/i.test(body.id || '') || !Number.isFinite(Date.parse(body.updated_at)) || !requestStatuses.includes(body.status)) throw new ServiceError('Please check the request and its status.', 400);
    for (const [key, limit] of [['public_note', 2000], ['internal_note', 4000], ['quote_details', 4000]] as const) if (typeof body[key] !== 'string' || body[key].length > limit) throw new ServiceError('Please check the notes and quotation.', 400);
    if (!['USD', 'RWF', 'EUR', 'GBP'].includes(body.quote_currency) || typeof body.availability_checked !== 'boolean' || typeof body.customer_accepted !== 'boolean' || (body.quote_amount !== null && (typeof body.quote_amount !== 'number' || !Number.isFinite(body.quote_amount) || body.quote_amount <= 0 || body.quote_amount > 9999999999.99))) throw new ServiceError('Please check the quotation and availability.', 400);
    const result = await rpc('hillsome_update_request', { p_id: body.id, p_actor: staff.id, p_expected: body.updated_at, p_status: body.status, p_public_note: body.public_note.trim(), p_internal_note: body.internal_note.trim(), p_quote_amount: body.quote_amount, p_quote_currency: body.quote_currency, p_quote_details: body.quote_details.trim(), p_availability_checked: body.availability_checked, p_customer_accepted: body.customer_accepted });
    return Response.json(result, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) { return errorResponse(error); }
}
