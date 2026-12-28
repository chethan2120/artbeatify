'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';

/**
 * The row of collector quotes. On desktop it sizes each column so every quote
 * runs to the same number of lines and they all end together. The words and
 * the type size never change — only how wide each column is. No column goes
 * below a readable width: a far longer quote then runs a little further,
 * and the names below still share one line.
 */
/** Narrowest a column may get, in rem. Matches the fallback in Testimonials. */
const MIN_COLUMN_REM = 14;

export default function QuoteRow({ columns, children }: { columns: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const row = ref.current;
    if (!row) return;
    const desktop = window.matchMedia('(min-width: 1200px)'); // matches .quotes in globals.css
    const quotes = [...row.querySelectorAll<HTMLElement>('blockquote')];
    let lastWidth = 0;

    const balance = () => {
      row.style.setProperty('--quote-columns', columns);
      if (!desktop.matches || quotes.length < 2) return;

      const lineHeight = parseFloat(getComputedStyle(quotes[0]).lineHeight);
      const lines = () => quotes.map((q) => Math.round(q.getBoundingClientRect().height / lineHeight));
      const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
      const room = row.clientWidth - gap * (quotes.length - 1);
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const floor = Math.min(MIN_COLUMN_REM * rem, room / quotes.length);

      // Narrowest width at which each quote still fits in `max` lines.
      const fit = (max: number) => {
        const low = quotes.map(() => 120);
        const high = quotes.map(() => room);
        while (high.some((h, i) => h - low[i] > 1)) {
          const mid = high.map((h, i) => Math.floor((h + low[i]) / 2));
          quotes.forEach((q, i) => (q.style.width = `${mid[i]}px`));
          lines().forEach((n, i) => (n <= max ? (high[i] = mid[i]) : (low[i] = mid[i])));
        }
        return high;
      };

      // Fewest lines that fit the row. The starting layout proves `most` fits.
      const start = lines();
      const most = Math.max(...start);
      for (let max = Math.min(...start); max <= most; max++) {
        const widths = fit(max).map((w) => Math.max(w, floor));
        if (widths.reduce((sum, w) => sum + w, 0) > room) continue;
        row.style.setProperty('--quote-columns', widths.map((w) => `${w}px`).join(' '));
        break;
      }
      quotes.forEach((q) => (q.style.width = ''));
    };

    const observer = new ResizeObserver(() => {
      if (row.clientWidth === lastWidth) return; // our own height change
      lastWidth = row.clientWidth;
      balance();
    });
    observer.observe(row);
    // Line breaks move when the web font replaces the fallback.
    let active = true;
    document.fonts.ready.then(() => active && balance());

    return () => {
      active = false;
      observer.disconnect();
    };
  }, [columns]);

  return (
    <div
      ref={ref}
      className="quotes reveal"
      data-reveal="stagger"
      style={{ '--quote-columns': columns } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
