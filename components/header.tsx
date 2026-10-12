'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { Menu, X, ArrowUpRight, Phone, Mail, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/components/language';
import { usePathname } from 'next/navigation';

const links = [['/services', 'Our services'], ['/tours', 'Our journeys'], ['/rwanda', 'Discover Rwanda'], ['/community', 'Community Impact'], ['/journal', 'Journal'], ['/about', 'Our story']];

export function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();

  return <><div className="contact-rail" aria-label="Direct Hillsome Trails contact"><div className="contact-rail-inner"><span className="contact-rail-message">Locally guided journeys across Rwanda</span><div className="contact-rail-links"><a href="tel:+250788320805"><Phone size={14} aria-hidden="true"/>+250 788 320 805</a><a className="contact-rail-email" href="mailto:info@hillsometrails.com"><Mail size={14} aria-hidden="true"/>info@hillsometrails.com</a><a href="https://wa.me/250788320805" target="_blank" rel="noopener noreferrer"><MessageCircle size={14} aria-hidden="true"/>WhatsApp</a></div></div></div><header className="header" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); }
  }}>
    <Link className="brand" href="/" aria-label={t('Hillsome Trails home')} onClick={() => setOpen(false)}><Image src="/images/Logo-Hillsome-1.svg" alt="Hillsome Trails" width={160} height={80} priority /></Link>
    <button ref={toggle} className="menu-button" onClick={() => setOpen(value => !value)} aria-label={t(open ? 'Close navigation' : 'Open navigation')} aria-expanded={open} aria-controls="main-nav">{open ? <X /> : <Menu />}</button>
    <nav id="main-nav" aria-label={t('Main navigation')} className={open ? 'nav open' : 'nav'}>
      {links.map(([href, label]) => <Link aria-current={path === href || path.startsWith(`${href}/`) ? 'page' : undefined} onClick={() => setOpen(false)} href={href} key={href}>{t(label)}</Link>)}
      <Link onClick={() => setOpen(false)} className="button small" href="/plan">{t('Share your interests')} <ArrowUpRight size={18} /></Link>
    </nav>
  </header></>;
}
