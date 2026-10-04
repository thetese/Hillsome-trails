import 'server-only';
import { cookies, headers } from 'next/headers';
import { languageCookie, resolveLanguage } from './language';
export async function getLanguagePreference() {
  const [cookieStore, requestHeaders] = await Promise.all([cookies(), headers()]);
  const preference = cookieStore.get(languageCookie)?.value;
  return resolveLanguage(preference, requestHeaders.get('accept-language'));
}
