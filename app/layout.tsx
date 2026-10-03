import {DM_Sans,Instrument_Serif} from 'next/font/google';
const sans=DM_Sans({subsets:['latin'],variable:'--font-sans',display:'swap'});
const serif=Instrument_Serif({subsets:['latin'],weight:'400',style:['normal','italic'],variable:'--font-serif',display:'swap'});
import type {Metadata} from 'next';import './globals.css';import {Header} from '@/components/header';import {Footer} from '@/components/ui';
export const metadata:Metadata={title:{default:'Hillsome Trails | Rwanda, closer to the heart',template:'%s | Hillsome Trails'},description:'Personal Rwanda journeys with a local team. Explore gorilla trekking, Akagera safaris, Kigali and tailor-made adventures.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" className={`${sans.variable} ${serif.variable}`}><body><a className="skip" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/></body></html>}
