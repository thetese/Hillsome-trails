'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { detectLanguage, languageCookie, type Language } from '@/lib/i18n/language';
import { translate } from '@/lib/i18n/translate';

const LanguageContext = createContext({ language: 'en' as Language, t: (text: string) => text });
export function LanguageProvider({ children, initialLanguage }: { children: React.ReactNode; initialLanguage: Language }) {
  const [language, setLanguage] = useState(initialLanguage);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  useEffect(() => {
    document.cookie = `${languageCookie}=; Path=/; Max-Age=0; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
    const apply = () => setLanguage(detectLanguage(navigator.languages?.length ? navigator.languages : [navigator.language]));
    apply(); window.addEventListener('languagechange', apply);
    return () => window.removeEventListener('languagechange', apply);
  }, []);
  return <LanguageContext.Provider value={{ language, t: text => translate(text, language) }}>{children}</LanguageContext.Provider>;
}
export function useLanguage() { return useContext(LanguageContext); }
export function Text({ children }: { children: string }) { const { t } = useLanguage(); return t(children); }
export function LocalizedMain({ children }: { children: React.ReactNode }) {
  const { language, t } = useLanguage(); const path = usePathname(); const localized = path === '/plan';
  return <><main id="main" lang={localized ? language : 'en'}>{language !== 'en' && <p className="language-notice" lang={language}>{t('Navigation and enquiry forms are available in this language. Detailed itineraries and policies are currently in English.')}</p>}{children}</main></>;
}
