import { isCountryCode } from './countries';
import { isLanguage, type Language } from './i18n/language';

export const requestStatuses = ['new', 'reviewing', 'quoted', 'confirmed', 'completed', 'cancelled'] as const;
export type RequestStatus = typeof requestStatuses[number];
export type RequestDraft = { kind: 'travel' | 'community'; mode: 'enquiry' | 'reservation'; tour: string; start: string; end: string; guests: number; name: string; email: string; phone: string; country: string; language: Language; preferences: string; organisation: string; focus: string; interests: string[]; consent: true };
export class RequestValidationError extends Error { constructor(message: string) { super(message); this.name = 'RequestValidationError'; } }
const fail = (message: string): never => { throw new RequestValidationError(message); };
function text(value: unknown, label: string, max: number, required = false) {
  if (typeof value !== 'string') return fail(`Please check ${label}.`);
  const result = value.trim();
  if (result.length > max || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(result)) return fail(`Please check ${label}.`);
  if (required && !result) return fail(`Please enter ${label}.`);
  return result;
}
function date(value: unknown, label: string, today: string) {
  const result = text(value, label, 10);
  if (result && (!/^\d{4}-\d{2}-\d{2}$/.test(result) || !Number.isFinite(Date.parse(result)) || new Date(result).toISOString().slice(0, 10) !== result || result < today)) fail(`Please choose a valid ${label} from today onwards.`);
  return result;
}
export function validateRequest(value: unknown, tourSlugs: string[], today: string): RequestDraft {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return fail('Please check your request.');
  const v = value as Record<string, unknown>;
  if (v.kind !== 'travel' && v.kind !== 'community') return fail('Please choose a request type.');
  if (v.mode !== 'enquiry' && v.mode !== 'reservation') return fail('Please choose an enquiry or reservation request.');
  if (v.consent !== true) return fail('Please agree to share your details with Hillsome Trails team.');
  const name = text(v.name, 'your name', 100, true);
  const email = text(v.email, 'your email address', 200, true).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Please enter a valid email address.');
  const phone = text(v.phone, 'your phone number', 40);
  const country = v.country === undefined ? '' : text(v.country, 'your country', 2).toUpperCase();
  if (country && !isCountryCode(country)) return fail('Please select a country from the list.');
  const language = v.language === undefined ? 'en' : v.language;
  if (!isLanguage(language)) return fail('Please choose a supported language.');
  const preferences = text(v.preferences, 'your preferences', 1500);
  const organisation = text(v.organisation, 'your organisation', 150);
  const focus = text(v.focus, 'your area of interest', 60);
  if (v.kind === 'community') {
    if (!['education', 'inclusive-livelihoods', 'teen-mothers', 'food-security', 'health-sanitation', 'partnership', 'general'].includes(focus)) return fail('Please choose a community topic.');
    return { kind: 'community', mode: 'enquiry', tour: '', start: '', end: '', guests: 0, name, email, phone, country, language, preferences, organisation, focus, interests: [], consent: true };
  }
  const tour = text(v.tour, 'your journey', 100);
  if (tour && !tourSlugs.includes(tour)) return fail('Please select an available journey.');
  const start = date(v.start, 'start date', today), end = date(v.end, 'end date', today);
  if (v.mode === 'reservation' && !start) return fail('Please choose a preferred start date.');
  if (end && !start) return fail('Please add a start date, or leave both dates flexible.');
  if (end && end < start) return fail('Your end date must be on or after your start date.');
  if (!Number.isInteger(v.guests) || Number(v.guests) < 1 || Number(v.guests) > 50) return fail('Please enter between 1 and 50 travellers.');
  if (!Array.isArray(v.interests) || v.interests.length > 4 || v.interests.some(i => !['Wildlife', 'Primates', 'Culture & food', 'Lake & relaxation'].includes(i))) return fail('Please check your selected interests.');
  return { kind: 'travel', mode: v.mode, tour, start, end, guests: Number(v.guests), name, email, phone, country, language, preferences, organisation: '', focus: 'general', interests: [...new Set(v.interests)] as string[], consent: true };
}
