'use client';
import Link from 'next/link';import Image from 'next/image';
import {useState} from 'react';
import {Menu,X,ArrowUpRight} from 'lucide-react';
import {usePathname} from 'next/navigation';
export function Header(){const [open,setOpen]=useState(false);const path=usePathname();return <header className="header"><Link className="brand" href="/" aria-label="Hillsome Trails home"><Image src="/images/Logo-Hillsome-1.svg" alt="Hillsome Trails" width={160} height={80} priority/></Link><button className="menu-button" onClick={()=>setOpen(!open)} aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="main-nav">{open?<X/>:<Menu/>}</button><nav id="main-nav" className={open?'nav open':'nav'}>{[['/tours','Our journeys'],['/rwanda','Discover Rwanda'],['/community','Community & Giving'],['/about','Our story']].map(([href,label])=><Link aria-current={path===href?'page':undefined} onClick={()=>setOpen(false)} href={href} key={href}>{label}</Link>)}<Link onClick={()=>setOpen(false)} className="button small" href="/plan">Plan your journey <ArrowUpRight size={16}/></Link></nav></header>}
