import type { Metadata } from 'next';
import { artworks } from '@/lib/artworks';
import ArtworkGrid from '@/components/ArtworkGrid';
import Newsletter from '@/components/Newsletter';

export const metadata: Metadata = {
  alternates: { canonical: '/artworks/' },
  title: 'Artworks',
  description:
    'All original paintings by Manamita Datta — monsoon, Bengal light, botanicals, figures, nocturnes and still lifes.',
};

export default function ArtworksPage() {
  return (
    <>
      <ArtworkGrid artworks={artworks} cinematic />

      <Newsletter />
    </>
  );
}
