export const languages = ['en', 'fr', 'rw'] as const;
export type Language = typeof languages[number];
export type LanguagePreference = Language | 'auto';
export const languageCookie = 'hillsome_language';
export const languageNames: Record<Language, string> = { en: 'English', fr: 'Français', rw: 'Ikinyarwanda' };
export function isLanguage(value: unknown): value is Language { return typeof value === 'string' && languages.includes(value as Language); }
export function detectLanguage(preferences: readonly string[]): Language {
  for (const preference of preferences) {
    const primary = preference.trim().toLowerCase().split(/[-_]/)[0];
    if (isLanguage(primary)) return primary;
  }
  return 'en';
}
export function languageFromHeader(header: string | null): Language {
  const values = (header || '').split(',').map((entry, index) => {
    const [tag, ...parameters] = entry.trim().split(';');
    const q = parameters.find(parameter => parameter.trim().startsWith('q='));
    const quality = q ? Number(q.trim().slice(2)) : 1;
    return { tag, quality, index };
  }).filter(item => item.tag && Number.isFinite(item.quality) && item.quality > 0 && item.quality <= 1)
    .sort((a,b) => b.quality - a.quality || a.index - b.index);
  return detectLanguage(values.map(item => item.tag));
}

export function resolveLanguage(preference: unknown, header: string | null): {language: Language; preference: LanguagePreference} {
  return isLanguage(preference) ? {language: preference, preference} : {language: languageFromHeader(header), preference: 'auto'};
}
