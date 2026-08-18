import type { Metadata } from 'next';
import Link from 'next/link';
import Testimonials from '@/components/Testimonials';
import { testimonials } from '@/lib/testimonials';
import Newsletter from '@/components/Newsletter';

export const metadata: Metadata = {
  alternates: { canonical: '/testimonials' },
  title: 'Collector stories',
  description:
    'Where paintings by Manamita Datta live now — in the words of the people who bought them.',
};

export default function TestimonialsPage() {
  return (
    <>
      <section className="collector-ledger" aria-labelledby="collector-ledger-title">
        <aside className="ledger-intro">
          <p className="eyebrow">Collector ledger</p>
          <h1 id="collector-ledger-title">Notes from the people who bought them</h1>
          <p className="ledger-deck">Mostly sent months after the painting arrived.</p>

          <nav className="ledger-index" aria-label="Collector story index">
            <span>Index</span>
            {testimonials.map((t, index) => (
              <a key={t.name} href={`#collector-${index + 1}`}>
                <b>{String(index + 1).padStart(2, '0')}</b>
                {t.place}
              </a>
            ))}
          </nav>
          <Link className="link ledger-cta" href="/commissions">Start your own story</Link>
        </aside>

        <Testimonials variant="ledger" />
      </section>

      <Newsletter />
    </>
  );
}
