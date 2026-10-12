'use client';

import Image from '@/components/localized-image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, ArrowLeft, Check, Mail, MessageCircle, Copy, Minus, Plus } from 'lucide-react';
import { collections, type TourSummary } from '@/lib/tour-types';
import { communityAreas } from '@/lib/community';
import { countries, countryName } from '@/lib/countries';
import { useLanguage } from '@/components/language';
import { countryLabels } from '@/lib/i18n/country-labels';
import { AvailabilityCalendar } from './availability-calendar';
import { languageNames } from '@/lib/i18n/language';

type Draft = { mode: string; tour: string; start: string; end: string; guests: string; name: string; email: string; phone: string; country: string; preferences: string; organisation: string; focus: string; interests: string[]; consent: boolean };
const interests = ['Wildlife', 'Primates', 'Culture & food', 'Lake & relaxation'];
const communityTopics = [...communityAreas.map(area => ({ id: area.id, title: area.title })), { id: 'partnership', title: 'Organisation partnership' }, { id: 'general', title: 'I would like to discuss an idea' }];

export function Planner({ journeys: tours, initialTour = '', initialMode = 'enquiry', initialFocus = 'general', initialStart = '', initialEnd = '', initialGuests = '2', community = false, today, online = false }: { journeys: TourSummary[]; initialTour?: string; initialMode?: string; initialFocus?: string; initialStart?: string; initialEnd?: string; initialGuests?: string; community?: boolean; today: string; online?: boolean }) {
  const { language, t } = useLanguage();
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<Draft>({ mode: initialMode === 'reservation' ? 'reservation' : 'enquiry', tour: tours.some(tour => tour.slug === initialTour) ? initialTour : '', start: initialStart, end: initialEnd, guests: initialGuests, name: '', email: '', phone: '', country: '', preferences: '', organisation: '', focus: communityTopics.some(topic => topic.id === initialFocus) ? initialFocus : 'general', interests: [], consent: false });
  const [budget,setBudget]=useState('Discuss my budget');
  const combinedPreferences=community ? draft.preferences : `${t('Budget range')}: ${t(budget)}\n${draft.preferences}`.trim();
  const [error, setError] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const [sending, setSending] = useState(false);
  const [receipt, setReceipt] = useState<{ reference: string; trackingCode: string } | null>(null);
  const submissionId = useRef('');
  useEffect(() => { submissionId.current = ''; }, [language]);
  const website = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const selectedTour = tours.find(tour => tour.slug === draft.tour);
  const displayCountry = (code: string) => language === 'en' ? countryName(code) : countryLabels[code]?.[language] || t('Not provided');
  const tourName = selectedTour ? t(selectedTour.title) : t('Tailor-made Rwanda journey');
  const focusName = communityTopics.find(topic => topic.id === draft.focus)?.title || 'Community conversation';
  const update = <K extends keyof Draft>(key: K, value: Draft[K]) => { submissionId.current = ''; setDraft(current => ({ ...current, [key]: value })); };

  function move(next: number) { setError(''); setCopyStatus(''); setStep(next); requestAnimationFrame(() => heading.current?.focus()); }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 1 && !community) {
      const fields = new FormData(event.currentTarget);
      const start = String(fields.get('start') || '');
      const end = String(fields.get('end') || '');
      if ((start && start < today) || (end && end < today)) { setError('Please choose travel dates from today onwards.'); return; }
      if (draft.mode === 'reservation' && !start) { setError('Please choose a preferred start date.'); return; }
      if (end && !start) { setError('Please add a start date, or leave both dates flexible.'); return; }
      if (end && start && end < start) { setError('Your return date must be on or after your start date.'); return; }
      if (!Number.isInteger(Number(draft.guests)) || Number(draft.guests) < 1 || Number(draft.guests) > 50) { setError('Please enter between 1 and 50 travellers.'); return; }
      setDraft(current => ({ ...current, start, end }));
    }
    if (step === 2 && !draft.name.trim()) { setError('Please enter your name.'); return; }
    move(step + 1);
  }
  function toggleInterest(value: string) { setDraft(current => ({ ...current, interests: current.interests.includes(value) ? current.interests.filter(item => item !== value) : [...current.interests, value] })); }

  const subject = community ? `${t('Community enquiry')}: ${t(focusName)}` : `${t(draft.mode === 'reservation' ? 'Reservation request' : 'Travel enquiry')}: ${tourName}`;
  const contactLines = `${t('Name')}: ${draft.name.trim()}\n${t('Email')}: ${draft.email.trim()}\n${t('Country')}: ${displayCountry(draft.country)}\n${t('Phone')}: ${draft.phone.trim() || t('Not provided')}`;
  const messageBody = community
    ? `${t('Hello Hillsome Trails,')}\n\n${t('I would like to discuss Seeds of Love /')} ${t(focusName)}.\n${t('Organisation')}: ${draft.organisation.trim() || t('Individual enquiry')}\n${t('My idea')}: ${draft.preferences.trim() || t('I would like to learn how to get involved.')}\n\n${contactLines}\n\n${t('Please share current needs and the next steps.')}`
    : `${t('Hello Hillsome Trails,')}\n\n${t(draft.mode === 'reservation' ? 'I would like to request a reservation for' : 'I would like to enquire about')} ${tourName}.\n${t('Travel dates')}: ${draft.start || t('Flexible')} / ${draft.end || t('Flexible')}\n${t('Travellers')}: ${draft.guests}\n${t('Interests')}: ${draft.interests.map(t).join(', ') || t('Open to suggestions')}\n${t('Preferences')}: ${combinedPreferences || t('None specified')}\n\n${contactLines}\n\n${t('Please confirm availability and provide a quotation.')}`;
  const message = `${messageBody}\n${t('Preferred language')}: ${languageNames[language]} (${language})`;
  const emailLink = `mailto:info@hillsometrails.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  const whatsApp = `https://wa.me/250788320805?text=${encodeURIComponent(message)}`;
  const review = community
    ? [['Topic', t(focusName)], ['Organisation', draft.organisation.trim() || t('Individual enquiry')], ['Your idea', draft.preferences.trim() || t('Discuss ways to get involved')]]
    : [['Request', t(draft.mode === 'reservation' ? 'Reservation request' : 'Enquiry')], ['Journey', tourName], ['Dates', `${draft.start || t('Flexible')} / ${draft.end || t('Flexible')}`], ['Travellers', draft.guests], ['Interests', draft.interests.map(t).join(', ') || t('Open to suggestions')], ['Preferences', combinedPreferences || t('None specified')]];
  review.push(['Name', draft.name.trim()], ['Email', draft.email.trim()], ['Country', displayCountry(draft.country)], ['Phone', draft.phone.trim() || t('Not provided')], ['Preferred language', languageNames[language]]);

  async function copyRequest() {
    try { await navigator.clipboard.writeText(message); setCopyStatus('Request copied. Paste it into your preferred messaging app.'); }
    catch { setCopyStatus('Copy is unavailable in this browser. Use email or WhatsApp to open your request.'); }
  }
  async function sendRequest() {
    if (sending || receipt) return;
    setSending(true); setError('');
    submissionId.current ||= crypto.randomUUID();
    try {
      const response = await fetch('/api/requests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ submissionId: submissionId.current, website: website.current?.value || '', draft: { ...draft, preferences:combinedPreferences, language, kind: community ? 'community' : 'travel', guests: Number(draft.guests) } }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Your request could not be submitted.');
      setReceipt(result);
      requestAnimationFrame(() => heading.current?.focus());
    } catch (error) { setError(error instanceof Error ? error.message : 'Your request could not be submitted. Please try again.'); }
    finally { setSending(false); }
  }

  return <div className="planner">
    <ol className="planner-progress" aria-label={t(`Step ${step} of 3`)}>{[community ? 'Your idea' : 'Your journey', 'Your details', 'Review & send'].map((label, index) => <li key={label} className={step >= index + 1 ? 'current' : ''} aria-current={step === index + 1 ? 'step' : undefined}><b>{step > index + 1 ? <Check size={15} /> : index + 1}</b><span>{t(label)}</span></li>)}</ol>
    <h2 ref={heading} tabIndex={-1}>{t(receipt ? 'Your request is received.' : step === 1 ? community ? 'Where would you like to help?' : 'What moves you?' : step === 2 ? 'Let’s get to know you.' : community ? 'Your idea, ready to share.' : 'A little closer to your journey.')}</h2>
    <p className="step-description">{t(receipt ? 'Save your reference and private tracking code. Our team will review your request.' : step === 1 ? community ? 'Tell us what you have in mind. We’ll discuss the possibilities together.' : 'A few details will help us shape a personal proposal.' : step === 2 ? 'How can our team reach you?' : online ? 'Check your details, then submit your request directly to our team.' : 'Check your details, then open your request in email or WhatsApp.')}</p>
    {step < 3 ? <form onSubmit={submit}>
      {step === 1 ? community ? <>
        <label>{t("Area of interest")}<select value={draft.focus} onChange={event => update('focus', event.target.value)}>{communityTopics.map(topic => <option key={topic.id} value={topic.id}>{t(topic.title)}</option>)}</select></label>
        <label>{t("Organisation")}{' '}<small>{t("(optional)")}</small><input autoComplete="organization" maxLength={150} value={draft.organisation} onChange={event => update('organisation', event.target.value)} placeholder={t('Joining as an individual? Leave this blank.')} /></label>
        <label>{t("Your idea or questions")}<textarea maxLength={1500} rows={5} placeholder={t('The support, partnership or conversation you have in mind…')} value={draft.preferences} onChange={event => update('preferences', event.target.value)} /></label>
      </> : <>
        <div className="mode-picker" role="group" aria-label={t('Type of request')}><button type="button" aria-pressed={draft.mode === 'enquiry'} className={draft.mode === 'enquiry' ? 'selected' : ''} onClick={() => update('mode', 'enquiry')}>{t("Make an enquiry")}<small>{t("Explore ideas & get a quote")}</small></button><button type="button" aria-pressed={draft.mode === 'reservation'} className={draft.mode === 'reservation' ? 'selected' : ''} onClick={() => update('mode', 'reservation')}>{t("Request dates")}<small>{t("Ask us to check availability")}</small></button></div>
        <label>{t("Your preferred journey")}<select value={draft.tour} onChange={event => update('tour', event.target.value)}><option value="">{t("A tailor-made Rwanda journey")}</option>{collections.map(collection => <optgroup key={collection.id} label={t(collection.title)}>{tours.filter(tour => tour.collection === collection.id).map(tour => <option key={tour.slug} value={tour.slug}>{t(tour.title)} · {t(tour.duration)}{t(tour.sample ? ' · Sample' : '')}</option>)}</optgroup>)}</select></label>
        {selectedTour && <><div className="selected-journey"><div><Image src={`/images/${selectedTour.image}`} alt={selectedTour.imageAlt} fill sizes="90px" /></div><span><strong>{t(selectedTour.title)}</strong><small>{t(selectedTour.duration)} · {t(selectedTour.place)}</small></span></div>{selectedTour.sample && <p className="fine-print">{t("This is a sample programme. We will agree the daily schedule and accessibility arrangements with you.")}</p>}</>}
        <div className="form-grid"><label>{t("Start date")}{draft.mode !== 'reservation' && <>{' '}<small>{t("(optional)")}</small></>}<input type="date" name="start" min={today} required={draft.mode === 'reservation'} value={draft.start} onInput={event => update('start', event.currentTarget.value)} onChange={event => update('start', event.target.value)} /></label><label>{t("End date")}{' '}<small>{t("(optional)")}</small><input type="date" name="end" min={draft.start || today} value={draft.end} onInput={event => update('end', event.currentTarget.value)} onChange={event => update('end', event.target.value)} /></label></div>
        {selectedTour && <AvailabilityCalendar key={selectedTour.slug} tour={selectedTour.slug} today={today} value={draft.start} guests={Number(draft.guests)||1} onSelect={day=>update('start',day)}/>}
        <label>{t("Budget range")}{' '}<small>{t("USD per person, excluding international flights")}</small><select value={budget} onChange={e=>{submissionId.current='';setBudget(e.target.value);}}>{['Discuss my budget','Under USD 2,000','USD 2,000–5,000','USD 5,000–10,000','USD 10,000+'].map(b=><option key={b} value={b}>{t(b)}</option>)}</select></label><p className="fine-print"><Link href="/pricing">{t("Check permit and park fees first")}</Link> · {t("Your selection is a preference, not a quoted tour price.")}</p>
        <div className="traveller-field"><label htmlFor="travellers">{t("Number of travellers")}</label><span className="traveller-control"><button type="button" aria-label={t('Remove a traveller')} disabled={Number(draft.guests) <= 1} onClick={() => update('guests', String(Math.max(1, Number(draft.guests || 1) - 1)))}><Minus size={18} /></button><input id="travellers" type="number" min="1" max="50" step="1" required value={draft.guests} onChange={event => update('guests', event.target.value)} /><button type="button" aria-label={t('Add a traveller')} disabled={Number(draft.guests) >= 50} onClick={() => update('guests', String(Math.min(50, Number(draft.guests || 0) + 1)))}><Plus size={18} /></button></span></div>
        <fieldset className="interest-picker"><legend>{t("What draws you here?")}{' '}<small>{t("(optional)")}</small></legend>{interests.map(interest => <button key={interest} type="button" aria-pressed={draft.interests.includes(interest)} className={draft.interests.includes(interest) ? 'selected' : ''} onClick={() => toggleInterest(interest)}>{t(interest)}</button>)}</fieldset>
      </> : <>
        <div className="form-grid"><label>{t("Your name")}<input autoComplete="name" required maxLength={100} value={draft.name} onChange={event => update('name', event.target.value)} /></label><label>{t("Email address")}<input type="email" autoComplete="email" required maxLength={200} value={draft.email} onChange={event => update('email', event.target.value)} /></label></div>
        <label>{t("Country / region")}{' '}<small>{t("(optional)")}</small><select name="country" autoComplete="country" value={draft.country} onChange={event => update('country', event.target.value)}><option value="">{t("Select your country or region")}</option>{countries.map(country => <option key={country.code} value={country.code}>{language === 'en' ? country.name : countryLabels[country.code][language]}</option>)}</select></label>
        <label>{t("Phone / WhatsApp")}{' '}<small>{t("(optional)")}</small><input type="tel" autoComplete="tel" maxLength={40} value={draft.phone} onChange={event => update('phone', event.target.value)} /></label>
        {!community && <label>{t("Anything else we should know?")}{' '}<small>{t("(optional)")}</small><textarea maxLength={1400} rows={4} placeholder={t('Accommodation preferences, budget range, accessibility needs or a special occasion…')} value={draft.preferences} onChange={event => update('preferences', event.target.value)} /></label>}
        <label className="checkbox-label"><input type="checkbox" required checked={draft.consent} onChange={event => update('consent', event.target.checked)} />{t("I agree to share these details with Hillsome Trails so the team can respond to my request.")}</label><p className="fine-print"><Link href="/privacy">{t("How we use your details")}</Link> · <Link href="/booking-guide">{t("How requests become confirmed bookings")}</Link>{!community && <> · <Link href="/booking-terms">{t("Partner payment and cancellation conditions")}</Link></>}</p>
      </>}
      {error && <p role="alert" className="form-error">{t(error)}</p>}
      <div className="form-actions">{step === 2 && <button type="button" className="text-link" onClick={() => move(1)}><ArrowLeft size={17} />{t("Back")}</button>}<button className="button" type="submit">{t(step === 1 ? 'Your details' : 'Review request')}<ArrowRight size={18} /></button></div>
      {step === 1 && <p className="fine-print">{t(community ? 'This starts a conversation. No donation or commitment is made.' : 'Your request is subject to availability. No payment is taken.')}</p>}
    </form> : receipt ? <div className="request-receipt" role="status"><span className="status-badge">{t("Received · awaiting review")}</span><dl className="review-details"><div><dt>{t("Reference")}</dt><dd>{receipt.reference}</dd></div><div><dt>{t("Tracking code")}</dt><dd className="tracking-code">{receipt.trackingCode}</dd></div></dl><p>{t("This acknowledges your request.")}{' '}{t(community ? 'No donation or commitment has been made.' : 'Your dates and price still require confirmation. No payment has been taken.')}</p><div className="send-actions"><Link href="/request-status" className="button">{t("Check request status")}<ArrowRight size={18} /></Link><button className="button outline" onClick={async () => { try { await navigator.clipboard.writeText(`Reference: ${receipt.reference}\nPrivate tracking code: ${receipt.trackingCode}`); setCopyStatus('Tracking details copied.'); } catch { setCopyStatus('Copy is unavailable. Please save the two codes shown above.'); } }}>{t("Copy tracking details")}</button></div><p className="fine-print">{t("Keep your tracking code private. Anyone with both codes can read your status and quotation.")}</p><p role="status">{t(copyStatus)}</p></div> : <>
      <dl className="review-details">{review.map(([key, value]) => <div key={key}><dt>{t(key)}</dt><dd>{value}</dd></div>)}</dl>
      <label className="form-honeypot" aria-hidden="true">{t("Website")}<input ref={website} tabIndex={-1} autoComplete="off" /></label>
      {error && <p role="alert" className="form-error">{t(error)}</p>}
      {online && <div className="direct-submit"><button type="button" className="button" disabled={sending} onClick={sendRequest}>{t(sending ? 'Submitting…' : community ? 'Submit community enquiry' : draft.mode === 'reservation' ? 'Submit reservation request' : 'Submit enquiry')}<ArrowRight size={18} /></button><p className="fine-print">{t("Your request will be saved for our team to review.")}{' '}{t(community ? 'No donation is taken.' : 'Submitting does not confirm a booking or take payment.')}</p></div>}
      {!community && <p className="fine-print"><Link href="/booking-terms">{t("Read the partner payment, rescheduling and cancellation policy")}</Link> · {t("Your written quotation sets the conditions that apply to your booking.")}</p>}<div className="send-actions"><a className="button" href={emailLink}><Mail size={18} />{t("Open email")}</a><a className="button outline" target="_blank" rel="noreferrer" href={whatsApp}><MessageCircle size={18} />{t("Open WhatsApp")}</a></div>
      <p className="fine-print">{t("Your request has not been sent yet. Send the prepared message in the app you choose.")}{' '}{t(community ? 'The team will discuss support arrangements with you directly.' : 'Reservations require confirmation from our team.')}</p>
      <div className="review-actions"><button className="text-link" disabled={sending} onClick={() => move(2)}><ArrowLeft size={17} />{t("Edit details")}</button><button className="text-link" onClick={copyRequest}><Copy size={16} />{t("Copy request")}</button></div><p role="status" className="copy-status">{t(copyStatus)}</p>
    </>}
  </div>;
}
