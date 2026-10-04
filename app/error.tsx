'use client';

import { Text } from '@/components/language';
import Link from 'next/link';
export default function ErrorPage({ reset }: { reset: () => void }) { return <section className="page-intro"><span className="eyebrow"><Text>{"LET’S FIND THE WAY"}</Text></span><h1><Text>{"A pause on"}</Text><br /><em><Text>{"the trail."}</Text></em></h1><p><Text>{"This page could not load. Try again, or contact our team for help with your journey."}</Text></p><div className="empty-actions"><button className="button" onClick={reset}><Text>{"Try again"}</Text></button><Link className="button outline" href="/contact"><Text>{"Contact our team"}</Text></Link></div></section>; }
