'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { usePathname } from 'next/navigation';

const links = [['/tours', 'Our journeys'], ['/rwanda', 'Discover Rwanda'], ['/community', 'Community & Giving'], ['/about', 'Our story']];

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();

  return <header className="header" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); }
  }}>
    <Link className="brand" href="/" aria-label="Hillsome Trails home" onClick={() => setOpen(false)}><Image src="/images/Logo-Hillsome-1.svg" alt="Hillsome Trails" width={160} height={80} priority /></Link>
    <button ref={toggle} className="menu-button" onClick={() => setOpen(value => !value)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-nav">{open ? <X /> : <Menu />}</button>
    <nav id="main-nav" aria-label="Main navigation" className={open ? 'nav open' : 'nav'}>
      {links.map(([href, label]) => <Link aria-current={path === href || path.startsWith(`${href}/`) ? 'page' : undefined} onClick={() => setOpen(false)} href={href} key={href}>{label}</Link>)}
      <Link onClick={() => setOpen(false)} className="button small" href="/plan">Plan your journey <ArrowUpRight size={18} /></Link>
    </nav>
  </header>;
}
