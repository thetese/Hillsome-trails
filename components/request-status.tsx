'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
const labels: Record<string, string> = { new: 'Received — awaiting review', reviewing: 'Being reviewed by our team', quoted: 'Your quotation is ready', confirmed: 'Confirmed by our team', completed: 'Completed', cancelled: 'Cancelled' };
type Status = { reference: string; status: string; updated_at: string; public_note: string; quote_amount: number | null; quote_currency: string; quote_details: string };
export function RequestStatusLookup({ online }: { online: boolean }) {
  const [reference, setReference] = useState(''), [code, setCode] = useState(''), [busy, setBusy] = useState(false), [error, setError] = useState(''), [result, setResult] = useState<Status | null>(null);
  return <div className="status-panel"><form onSubmit={async event => { event.preventDefault(); setBusy(true); setError(''); setResult(null); try { const response = await fetch('/api/requests/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reference: reference.trim().toUpperCase(), code: code.trim().toLowerCase() }) }); const data = await response.json(); if (!response.ok) throw new Error(data.error); setResult(data); } catch (e) { setError(e instanceof Error ? e.message : 'Please try again.'); } finally { setBusy(false); } }}>
    <label>Request reference<input required maxLength={15} value={reference} onChange={e => setReference(e.target.value)} placeholder="HT-…" autoComplete="off" spellCheck={false} /></label>
    <label>Private tracking code<input required type="password" maxLength={64} value={code} onChange={e => setCode(e.target.value)} autoComplete="off" /></label>
    <button className="button" disabled={busy || !online}>{busy ? 'Checking…' : 'Check my request'}<ArrowRight size={18} /></button>
    {!online && <p className="fine-print">Online tracking is not yet available. <Link href="/contact">Contact our team</Link> to check your enquiry.</p>}
    {error && <p role="alert" className="form-error">{error}</p>}
  </form>{result && <section className="status-result" aria-live="polite"><span className="status-badge">{labels[result.status] || result.status}</span><h2>{result.reference}</h2><p>Updated {new Date(result.updated_at).toLocaleDateString('en-GB')}</p>{result.public_note && <p className="preserve-lines">{result.public_note}</p>}{result.quote_amount !== null && <><h3>Your quotation</h3><p>{new Intl.NumberFormat('en-GB', { style: 'currency', currency: result.quote_currency }).format(result.quote_amount)}</p><p className="preserve-lines">{result.quote_details}</p></>}<p className="fine-print">A quotation is not a confirmed booking. Check the status above and the arrangements agreed with our team.</p><Link href="/contact" className="text-link">Discuss my request <ArrowRight size={18} /></Link></section>}</div>;
}
