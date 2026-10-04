import 'server-only';
import { headers } from 'next/headers';
import { languageFromHeader } from './language';
export async function getLanguagePreference() {
  const requestHeaders = await headers();
  return { language: languageFromHeader(requestHeaders.get('accept-language')) };
}
