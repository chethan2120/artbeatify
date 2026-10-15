import type { Metadata } from 'next';
import Link from 'next/link';
import Testimonials from '@/components/Testimonials';
import Newsletter from '@/components/Newsletter';

export const metadata: Metadata = {
  alternates: { canonical: '/testimonials/' },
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

          <Link className="link ledger-cta" href="/commissions">Start your own story</Link>
        </aside>

        <Testimonials variant="ledger" />
      </section>

      <Newsletter />
    </>
  );
}
