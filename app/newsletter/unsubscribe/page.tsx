import {NewsletterPreferences} from '@/components/newsletter';
export const metadata={title:'Email preferences',robots:{index:false,follow:false}};
export default function Page(){return <section className="section"><NewsletterPreferences action="unsubscribe"/></section>;}
