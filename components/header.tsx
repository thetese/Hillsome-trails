'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/components/language';
import { usePathname } from 'next/navigation';

// Let the images, destinations and stories lead. Supporting links remain
// accessible in the mobile menu and in the comprehensive footer.
const primaryLinks = [
  ['/tours', 'Journeys'],
  ['/rwanda', 'Discover Rwanda'],
  ['/about', 'Our story'],
  ['/journal', 'Journal'],
] as const;

const secondaryLinks = [
  ['/services', 'Our services'],
  ['/community', 'Community impact'],
  ['/contact', 'Contact'],
] as const;

export function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();

  const closeMenu = () => setOpen(false);
  const current = (href: string) => path === href || path.startsWith(`${href}/`);

  return (
    <header className="header site-header" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        closeMenu();
        toggle.current?.focus();
      }
    }}>
      <Link className="brand" href="/" aria-label={t('Hillsome Trails home')} onClick={closeMenu}>
        <Image src="/images/hillsome-trails-logo.svg" alt="Hillsome Trails" width={208} height={56} priority />
      </Link>
      <button
        ref={toggle}
        type="button"
        className="menu-button"
        onClick={() => setOpen(value => !value)}
        aria-label={t(open ? 'Close navigation' : 'Open navigation')}
        aria-expanded={open}
        aria-controls="main-nav"
      >
        {open ? <X size={23} /> : <Menu size={23} />}
      </button>
      <nav id="main-nav" aria-label={t('Main navigation')} className={open ? 'nav open' : 'nav'}>
        {primaryLinks.map(([href, label]) => (
          <Link
            href={href}
            key={href}
            aria-current={current(href) ? 'page' : undefined}
            onClick={closeMenu}
          >
            {t(label)}
          </Link>
        ))}
        <div className="nav-secondary" aria-label={t('More links')}>
          {secondaryLinks.map(([href, label]) => (
            <Link
              href={href}
              key={href}
              aria-current={current(href) ? 'page' : undefined}
              onClick={closeMenu}
            >
              {t(label)}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
