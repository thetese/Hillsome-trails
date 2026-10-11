'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/language';
import { usePathname } from 'next/navigation';

const links = [['/services', 'Our services'], ['/tours', 'Our journeys'], ['/rwanda', 'Discover Rwanda'], ['/community', 'Community Impact'], ['/journal', 'Journal'], ['/about', 'Our story']];

export function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();

  return <header className="header" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); }
  }}>
    <Link className="brand" href="/" aria-label={t('Hillsome Trails home')} onClick={() => setOpen(false)}><Image src="/images/Logo-Hillsome-1.svg" alt="Hillsome Trails" width={160} height={80} priority /></Link>
    <button ref={toggle} className="menu-button" onClick={() => setOpen(value => !value)} aria-label={t(open ? 'Close navigation' : 'Open navigation')} aria-expanded={open} aria-controls="main-nav">{open ? <X /> : <Menu />}</button>
    <nav id="main-nav" aria-label={t('Main navigation')} className={open ? 'nav open' : 'nav'}>
      {links.map(([href, label]) => <Link aria-current={path === href || path.startsWith(`${href}/`) ? 'page' : undefined} onClick={() => setOpen(false)} href={href} key={href}>{t(label)}</Link>)}
      <Link onClick={() => setOpen(false)} className="button small" href="/plan">{t('Plan your journey')} <ArrowUpRight size={18} /></Link>
    </nav>
  </header>;
}
