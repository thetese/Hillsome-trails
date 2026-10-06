import Link from 'next/link';
import { Text } from '@/components/language';
import { FAQ } from '@/components/faq';
import { CTA } from '@/components/ui';
import { travelFAQs } from '@/lib/travel-guide';
import { localizeMetadata } from '@/lib/i18n/metadata';
import { getLanguagePreference } from '@/lib/i18n/server';
export async function generateMetadata(){const {language}=await getLanguagePreference();return localizeMetadata({title:'Rwanda Travel FAQ: Permits, Prices & Accessible Tours',description:'Answers about Rwanda gorilla trekking permits, fitness, solo travel, accessibility, prices, booking and cancellation terms.'},language,'/faq');}
export default function FAQPage(){return <><section className="page-intro"><span className="eyebrow"><Text>GOOD QUESTIONS. CLEAR ANSWERS.</Text></span><h1><Text>Before you follow</Text><br/><em><Text>your trail.</Text></em></h1><p><Text>Practical answers to help you plan with confidence. Your local team is here when you need more detail.</Text></p></section><section className="section resource-body"><FAQ items={travelFAQs}/><div className="resource-links"><Link href="/pricing"><Text>Budgets & park fees</Text></Link><Link href="/booking-guide"><Text>How booking works</Text></Link><Link href="/booking-terms"><Text>Payment & cancellation</Text></Link><Link href="/travel-guide"><Text>Travel advice</Text></Link></div></section><CTA/></>;}
