'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { scrollToTop } from '@/lib/scrollToTop';

/** The ARTbeatify mark: ART serif, beat script, ify serif, over the painted pulse. */
export default function Wordmark({ variant = 'header' }: { variant?: 'header' | 'footer' }) {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      className={`wordmark${variant === 'footer' ? ' wordmark--footer' : ''}`}
      aria-label="ARTbeatify — paintings by Manamita Datta, home"
      onClick={() => {
        // Already home: the route will not change, so take the visitor up.
        if (pathname === '/') scrollToTop(true);
      }}
    >
      <Image
        src="/brand/wordmark.png"
        alt=""
        width={1167}
        height={433}
        priority={variant === 'header'}
        sizes="(max-width: 620px) 200px, 400px"
      />
    </Link>
  );
}
