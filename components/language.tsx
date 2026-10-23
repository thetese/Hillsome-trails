'use client';

import { Children, cloneElement, createContext, isValidElement, useContext, useEffect, useState, type ReactNode } from 'react';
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
function translateChildren(children: ReactNode, t: (text: string) => string): ReactNode {
  return Children.map(children, child => {
    if (typeof child === 'string') return t(child);
    if (child == null || typeof child === 'number' || typeof child === 'boolean') return child;
    if (isValidElement<{ children?: ReactNode }>(child)) {
      return cloneElement(child, { children: translateChildren(child.props.children, t) });
    }
    return child;
  });
}
export function Text({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();
  return <>{translateChildren(children, t)}</>;
}
export function LocalizedMain({ children }: { children: React.ReactNode }) {
  const { language } = useLanguage();
  return <main id="main" lang={language}>{children}</main>;
}
