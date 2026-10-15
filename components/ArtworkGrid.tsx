'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Artwork } from '@/lib/artworks';
import { collections } from '@/lib/collections';
import ArtworkCard from './ArtworkCard';

export default function ArtworkGrid({ artworks, cinematic = false }: { artworks: Artwork[]; cinematic?: boolean }) {
  const [active, setActive] = useState('all');
  const shown = active === 'all' ? artworks : artworks.filter((a) => a.collection === active);
  const hero = artworks.find((art) => art.slug === 'event-of-ghadeer') ?? artworks[0];

  const filterButtons = (
    <div className="filters" role="group" aria-label="Filter by collection">
      <button aria-pressed={active === 'all'} onClick={() => setActive('all')}>
        All {artworks.length}
      </button>
      {collections.map((c) => (
        <button key={c.id} aria-pressed={active === c.id} onClick={() => setActive(c.id)}>
          {c.title}
        </button>
      ))}
    </div>
  );

  return (
    <>
      {cinematic && (
        <section className="artworks-cinema" aria-labelledby="artworks-title">
          <Image
            className="artworks-cinema-image"
            src={hero.file}
            alt={`${hero.title} — ${hero.medium || 'painting'} by Manamita Datta`}
            fill
            priority
            sizes="100vw"
          />
          <div className="artworks-cinema-shade" />
          <div className="artworks-cinema-copy">
            <p className="eyebrow">Artworks</p>
            <h1 id="artworks-title">Every painting, <span>in one room.</span></h1>
            <p>Every original and every piece of fanart in one place. Sold works stay here — they are part of the story, and they show what a commission can become.</p>
            <a className="cinema-browse" href="#artwork-gallery">Browse artworks <span aria-hidden="true">→</span></a>
          </div>

        </section>
      )}

      <section id="artwork-gallery" className="wrap artwork-gallery-section">
        {filterButtons}

        <div className="grid reveal" data-reveal="stagger">
          {shown.map((art, i) => (
            <ArtworkCard key={art.slug} art={art} priority={i < 3} />
          ))}
        </div>
      </section>
    </>
  );
}
