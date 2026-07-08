'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const navItems = [
  { href: '/technology', label: 'Technology' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/materials', label: 'Materials' },
  { href: '/mission', label: 'Mission' },
  { href: '/investors', label: 'Investors' },
  { href: '/news', label: 'News' },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeNav = () => setOpen(false);

  return (
    <header
      id="site-header"
      role="banner"
      ref={headerRef}
      className={scrolled ? 'scrolled' : ''}
    >
      <div className="header-inner">
        <Link href="/" className="site-logo" aria-label="AluminAiry Home" onClick={closeNav}>
          <span className="logo-text">AluminAiry</span>
        </Link>

        <nav
          className={`main-nav${open ? ' open' : ''}`}
          id="main-nav"
          role="navigation"
          aria-label="Primary"
        >
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <li key={item.href} className={active ? 'current-menu-item' : ''}>
                <Link href={item.href} onClick={closeNav}>
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link href="/contact" className="nav-cta" onClick={closeNav}>
              Get In Touch
            </Link>
          </li>
        </nav>

        <button
          className={`hamburger${open ? ' active' : ''}`}
          id="hamburger"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
