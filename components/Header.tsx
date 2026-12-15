'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Wordmark from './Wordmark';

const links = [
  ['/artworks', 'Artworks'],
  ['/collections', 'Collections'],
  ['/about', 'About'],
  ['/commissions', 'Commissions'],
  ['/testimonials', 'Collectors'],
  ['/contact', 'Contact'],
] as const;

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the menu on every route change, including the logo and Back.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="header" data-scrolled={scrolled}>
      <div className="wrap header-inner">
        <Wordmark />
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className="nav" data-open={open}>
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              // The route does not change on the current page, so close here too.
              onClick={() => setOpen(false)}
              aria-current={pathname.startsWith(href) ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
