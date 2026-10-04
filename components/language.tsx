'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { detectLanguage, isLanguage, languageCookie, languageNames, type Language, type LanguagePreference } from '@/lib/i18n/language';
import { translate } from '@/lib/i18n/translate';

const LanguageContext = createContext({ language: 'en' as Language, preference: 'auto' as LanguagePreference, choose: (_: LanguagePreference) => {}, t: (text: string) => text });
export function LanguageProvider({ children, initialLanguage, initialPreference }: { children: React.ReactNode; initialLanguage: Language; initialPreference: LanguagePreference }) {
  const [language, setLanguage] = useState(initialLanguage);
  const [preference, setPreference] = useState(initialPreference);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  useEffect(() => {
    if (preference !== 'auto') return;
    const apply = () => setLanguage(detectLanguage(navigator.languages?.length ? navigator.languages : [navigator.language]));
    apply(); window.addEventListener('languagechange', apply);
    return () => window.removeEventListener('languagechange', apply);
  }, [preference]);
  function choose(value: LanguagePreference) {
    if (value !== 'auto' && !isLanguage(value)) return;
    setPreference(value);
    setLanguage(value === 'auto' ? detectLanguage(navigator.languages?.length ? navigator.languages : [navigator.language]) : value);
    document.cookie = `${languageCookie}=${value === 'auto' ? '' : value}; Path=/; Max-Age=${value === 'auto' ? 0 : 31536000}; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
  }
  return <LanguageContext.Provider value={{ language, preference, choose, t: text => translate(text, language) }}>{children}</LanguageContext.Provider>;
}
export function useLanguage() { return useContext(LanguageContext); }
export function Text({ children }: { children: string }) { const { t } = useLanguage(); return t(children); }
export function LanguageSelector() {
  const { preference, choose, language, t } = useLanguage();
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  return <label className="language-selector"><span className="language-label">{t('Language')}</span><select disabled={!ready} aria-label="Language / Langue / Ururimi" value={preference} onChange={event => choose(event.target.value as LanguagePreference)}><option value="auto">{t('Browser preference')} · {languageNames[language]}</option><option value="en" lang="en">English</option><option value="fr" lang="fr">Français</option><option value="rw" lang="rw">Ikinyarwanda</option></select></label>;
}
export function LocalizedMain({ children }: { children: React.ReactNode }) {
  const { language, t } = useLanguage(); const path = usePathname(); const localized = path === '/plan';
  return <><main id="main" lang={localized ? language : 'en'}>{language !== 'en' && <p className="language-notice" lang={language}>{t('Navigation and enquiry forms are available in this language. Detailed itineraries and policies are currently in English.')}</p>}{children}</main></>;
}
