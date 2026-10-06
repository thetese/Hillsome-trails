import { localizeMetadata } from '@/lib/i18n/metadata';
import { LanguageProvider, LocalizedMain, Text } from '@/components/language';
import { getLanguagePreference } from '@/lib/i18n/server';
import { DM_Sans, Lora } from 'next/font/google';
const sans = DM_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' });
const serif = Lora({ subsets: ['latin', 'latin-ext'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });
import { BusinessSchema } from '@/components/structured-data';
import { ContactDock } from '@/components/travel-support';
import './globals.css';
import './typography.css';
import {Header} from '@/components/header';import {Footer} from '@/components/ui';
export async function generateMetadata() { const {language} = await getLanguagePreference(); return localizeMetadata({title:{default:'Hillsome Trails | Rwanda Gorilla Trekking & Safaris',template:'%s | Hillsome Trails'},description:'Discover Rwanda with Hillsome Trails: gorilla trekking, Akagera Big Five safaris, lodges and hotels, private guides and tailor-made tours from Kigali.'},language); }
export default async function Layout({children}:{children:React.ReactNode}){const { language } = await getLanguagePreference(); return <html lang={language} className={`${sans.variable} ${serif.variable}`}><body><LanguageProvider initialLanguage={language}><a className="skip" href="#main"><Text>Skip to content</Text></a><BusinessSchema/><Header/><LocalizedMain>{children}</LocalizedMain><Footer/><ContactDock/></LanguageProvider></body></html>}
