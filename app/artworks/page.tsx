import type { Metadata } from 'next';
import { artworks } from '@/lib/artworks';
import ArtworkGrid from '@/components/ArtworkGrid';
import Newsletter from '@/components/Newsletter';

export const metadata: Metadata = {
  alternates: { canonical: '/artworks/' },
  title: 'Artworks',
  description:
    'Every painting by Manamita Datta — originals in oil and acrylic, fanart, commissioned work and cover art.',
};

export default function ArtworksPage() {
  return (
    <>
      <ArtworkGrid artworks={artworks} cinematic />

      <Newsletter />
    </>
  );
}
