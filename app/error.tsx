'use client';
import Link from 'next/link';
export default function ErrorPage({ reset }: { reset: () => void }) { return <section className="page-intro"><span className="eyebrow">LET’S FIND THE WAY</span><h1>A pause on<br /><em>the trail.</em></h1><p>This page could not load. Try again, or contact our team for help with your journey.</p><div className="empty-actions"><button className="button" onClick={reset}>Try again</button><Link className="button outline" href="/contact">Contact our team</Link></div></section>; }
