import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { JournalBrowser } from '@/components/journal-browser';
import { publishedJournalPosts } from '@/lib/journal';
import { CTA } from '@/components/ui';
import './journal.css';

export const dynamic = 'force-dynamic';
export const metadata = {title:'The Hillsome Journal | Rwanda Travel Stories & News',description:'Read the Hillsome Journal: Rwanda travel inspiration, destination stories, community updates and practical insights from the Hillsome Trails team.',alternates:{canonical:'/journal',types:{'application/rss+xml':'/journal/feed.xml'}}};
export default async function JournalPage(){
 const posts=await publishedJournalPosts();
 return <><section className="journal-intro"><div><span className="eyebrow">A THOUSAND HILLS. ENDLESS STORIES.</span><h1>The Hillsome <em>Journal.</em></h1><p>Stories from the heart of Rwanda. Places to discover, people to learn from, and inspiration for the journey ahead.</p><Link className="journal-intro-link" href="/travel-guide">Looking for practical travel advice? Explore our guides <ArrowUpRight size={17}/></Link></div></section><section className="journal-section"><JournalBrowser posts={posts}/></section><CTA/></>;
}
