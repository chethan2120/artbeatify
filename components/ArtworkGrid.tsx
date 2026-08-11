'use client';

import { useState } from 'react';
import type { Artwork } from '@/lib/artworks';
import { collections } from '@/lib/collections';
import ArtworkCard from './ArtworkCard';

export default function ArtworkGrid({ artworks }: { artworks: Artwork[] }) {
  const [active, setActive] = useState('all');
  const shown = active === 'all' ? artworks : artworks.filter((a) => a.collection === active);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter by collection">
        <button aria-pressed={active === 'all'} onClick={() => setActive('all')}>
          All {artworks.length}
        </button>
        {collections.map((c) => (
          <button
            key={c.id}
            aria-pressed={active === c.id}
            onClick={() => setActive(c.id)}
          >
            {c.title}
          </button>
        ))}
      </div>

      <div className="grid reveal" data-reveal="stagger">
        {shown.map((art, i) => (
          <ArtworkCard key={art.slug} art={art} priority={i < 3} />
        ))}
      </div>
    </>
  );
}
