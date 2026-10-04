import { messages } from './messages';
import type { Language } from './language';

export function translate(text: string, language: Language) {
  if (language === 'en') return text;
  const trimmed = text.trim();
  const translated = messages[trimmed]?.[language === 'fr' ? 0 : 1];
  return translated ? text.replace(trimmed, translated) : text;
}
