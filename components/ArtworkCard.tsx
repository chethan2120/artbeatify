import Image from 'next/image';
import Link from 'next/link';
import type { Artwork } from '@/lib/artworks';
import { inr } from '@/lib/site';

const statusLabel = { available: '', reserved: 'Reserved', sold: 'Sold', commissioned: 'Commissioned' } as const;

export default function ArtworkCard({ art, priority }: { art: Artwork; priority?: boolean }) {
  const label = statusLabel[art.status];
  return (
    <Link href={`/artworks/${art.slug}`} className="card" data-o={art.orientation}>
      <div className="card-frame" data-o={art.orientation} style={{ aspectRatio: art.ratio }}>
        <Image
          src={art.file}
          alt={art.medium ? `${art.title} — ${art.medium}` : art.title}
          fill
          sizes="(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 33vw"
          priority={priority}
        />
      </div>
      <div className="card-meta">
        <span className="card-title">{art.title}</span>
        <span className={`card-sub${art.status === 'sold' ? ' tag-sold' : ''}`}>
          {label || art.size}
        </span>
        {art.price !== undefined && art.status !== 'sold' && (
          <span className="card-price">{inr(art.price)}</span>
        )}
      </div>
    </Link>
  );
}
