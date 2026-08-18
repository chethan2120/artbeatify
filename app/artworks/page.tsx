import type { Metadata } from 'next';
import { artworks } from '@/lib/artworks';
import ArtworkGrid from '@/components/ArtworkGrid';
import Newsletter from '@/components/Newsletter';

export const metadata: Metadata = {
  alternates: { canonical: '/artworks' },
  title: 'Artworks',
  description:
    'All original paintings by Manamita Datta — monsoon, Bengal light, botanicals, figures, nocturnes and still lifes.',
};

export default function ArtworksPage() {
  return (
    <>
      <section className="wrap pagehead">
        <p className="eyebrow">Artworks</p>
        <h1>
          Every painting, <span className="script">in one room.</span>
        </h1>
        <p className="lede">
          Every original and every piece of fanart in one place. Sold works stay here — they are part of
          the story, and they show what a commission can become.
        </p>
      </section>

      <section className="wrap" style={{ paddingBottom: 'var(--section)' }}>
        <ArtworkGrid artworks={artworks} />
      </section>

      <Newsletter />
    </>
  );
}
