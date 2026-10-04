import { LanguageProvider, LocalizedMain, Text } from '@/components/language';
import { getLanguagePreference } from '@/lib/i18n/server';
import {DM_Sans,Instrument_Serif} from 'next/font/google';
const sans=DM_Sans({subsets:['latin'],variable:'--font-sans',display:'swap'});
const serif=Instrument_Serif({subsets:['latin'],weight:'400',style:['normal','italic'],variable:'--font-serif',display:'swap'});
import type {Metadata} from 'next';import './globals.css';import {Header} from '@/components/header';import {Footer} from '@/components/ui';
export const metadata:Metadata={title:{default:'Hillsome Trails | Rwanda, closer to the heart',template:'%s | Hillsome Trails'},description:'Personal Rwanda journeys with a local team. Explore gorilla trekking, Akagera safaris, Kigali and tailor-made adventures.'};
export default async function Layout({children}:{children:React.ReactNode}){const { language, preference } = await getLanguagePreference(); return <html lang={language} className={`${sans.variable} ${serif.variable}`}><body><LanguageProvider initialLanguage={language} initialPreference={preference}><a className="skip" href="#main"><Text>Skip to content</Text></a><Header/><LocalizedMain>{children}</LocalizedMain><Footer/></LanguageProvider></body></html>}
