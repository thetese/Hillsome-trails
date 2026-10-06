'use client';

import { BookingActions } from './booking-actions';
import type { BookingTerms,Payment } from '@/lib/booking-features';
import { LocalizedTag } from '@/components/localized-elements';

import { Text, useLanguage } from '@/components/language';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
const labels: Record<string, string> = { new: 'Received — awaiting review', reviewing: 'Being reviewed by our team', quoted: 'Your quotation is ready', confirmed: 'Confirmed by our team', completed: 'Completed', cancelled: 'Cancelled' };
type Status = { reference: string; status: string; updated_at: string; public_note: string; quote_amount: number | null; quote_currency: string; quote_details: string; booking_terms:BookingTerms|null;payments:Payment[];payment_enabled:boolean };
export function RequestStatusLookup({ online }: { online: boolean }) {
  const {language} = useLanguage();
  const [reference, setReference] = useState(''), [code, setCode] = useState(''), [busy, setBusy] = useState(false), [error, setError] = useState(''), [result, setResult] = useState<Status | null>(null);
  return <div className="status-panel"><form onSubmit={async event => { event.preventDefault(); setBusy(true); setError(''); setResult(null); try { const response = await fetch('/api/requests/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reference: reference.trim().toUpperCase(), code: code.trim().toLowerCase() }) }); const data = await response.json(); if (!response.ok) throw new Error(data.error); setResult(data); } catch (e) { setError(e instanceof Error ? e.message : 'Please try again.'); } finally { setBusy(false); } }}>
    <label><Text>{"Request reference"}</Text><LocalizedTag as="input" required maxLength={15} value={reference} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setReference(e.target.value)} placeholder="HT-…" autoComplete="off" spellCheck={false} /></label>
    <label><Text>{"Private tracking code"}</Text><input required type="password" maxLength={64} value={code} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCode(e.target.value)} autoComplete="off" /></label>
    <button className="button" disabled={busy || !online}>{<Text>{busy ? 'Checking…' : 'Check my request'}</Text>}<ArrowRight size={18} /></button>
    {<Text>{!online && <p className="fine-print"><Text>{"Online tracking is not yet available. "}</Text><Link href="/contact"><Text>{"Contact our team"}</Text></Link><Text>{" to check your enquiry."}</Text></p>}</Text>}
    {<Text>{error && <p role="alert" className="form-error">{<Text>{error}</Text>}</p>}</Text>}
  </form>{<Text>{result && <section className="status-result" aria-live="polite"><span className="status-badge">{<Text>{labels[result.status] || result.status}</Text>}</span><h2>{<Text>{result.reference}</Text>}</h2><p><Text>{"Updated "}</Text>{<Text>{new Date(result.updated_at).toLocaleDateString(language)}</Text>}</p>{<Text>{result.public_note && <p className="preserve-lines">{result.public_note}</p>}</Text>}{<Text>{result.quote_amount !== null && <><h3><Text>{"Your quotation"}</Text></h3><p>{<Text>{new Intl.NumberFormat(language, { style: 'currency', currency: result.quote_currency }).format(result.quote_amount)}</Text>}</p><p className="preserve-lines">{result.quote_details}</p></>}</Text>}<BookingActions key={result.booking_terms?.version||'none'} terms={result.booking_terms} payments={result.payments||[]} currency={result.quote_currency} paymentEnabled={result.payment_enabled} status={result.status} expected={result.updated_at} reference={reference.trim().toUpperCase()} code={code.trim().toLowerCase()} onUpdate={()=>{void fetch('/api/requests/track',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({reference:reference.trim().toUpperCase(),code:code.trim().toLowerCase()})}).then(async r=>{const d=await r.json();if(!r.ok)throw Error(d.error);setResult(d);}).catch(e=>setError(e.message));}}/><p className="fine-print"><Text>{"A quotation is not a confirmed booking. Check the status above and the arrangements agreed with our team."}</Text></p><Link href="/contact" className="text-link"><Text>{"Discuss my request "}</Text><ArrowRight size={18} /></Link></section>}</Text>}</div>;
}
