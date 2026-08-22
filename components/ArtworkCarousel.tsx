'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const ROTATE_MS = 4500;

export default function ArtworkCarousel({
  images,
  alt,
  ratio,
}: {
  images: string[];
  alt: string;
  ratio: number;
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const id = setInterval(() => setActive((i) => (i + 1) % images.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <div className="museum-carousel">
      <div className="museum-carousel-stage">
        {images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={alt}
            width={Math.round(1400 * ratio)}
            height={1400}
            priority={i === 0}
            loading={i === 0 ? undefined : 'eager'}
            sizes="(max-width: 900px) 100vw, 60vw"
            className="museum-carousel-img"
            style={{ opacity: i === active ? 1 : 0 }}
          />
        ))}
      </div>

      {images.length > 1 && (
        <div className="museum-carousel-thumbs" role="tablist" aria-label="Artwork photos">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show photo ${i + 1}`}
              className="museum-carousel-thumb"
              data-active={i === active}
              onClick={() => setActive(i)}
            >
              <Image src={src} alt="" width={96} height={96} sizes="96px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
