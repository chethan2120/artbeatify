import type { Metadata } from 'next';
import Link from 'next/link';
import Testimonials from '@/components/Testimonials';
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
      <section className="wrap pagehead">
        <p className="eyebrow">Collectors</p>
        <h1>
          Where the paintings <span className="script">live now.</span>
        </h1>
        <p className="lede">
          Notes from the people who bought them, mostly sent months after the painting arrived.
        </p>
      </section>

      <section className="wrap" style={{ paddingBottom: 'var(--section)' }}>
        <Testimonials />
        <p style={{ marginTop: 'clamp(3rem, 6vw, 5rem)' }}>
          <Link className="btn" href="/commissions">
            Start your own
          </Link>
        </p>
      </section>

      <Newsletter />
    </>
  );
}
