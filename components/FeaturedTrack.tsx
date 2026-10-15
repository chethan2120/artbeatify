import Image from 'next/image';
import Link from 'next/link';
import { featured } from '@/lib/artworks';
import { usd } from '@/lib/site';

/**
 * Selected works as one long rail. On desktop Motion pins the section and
 * scrubs the rail sideways; on touch it stays a native snap-scroller.
 */
export default function FeaturedTrack() {
  const works = featured();

  return (
    // ScrollTrigger's pin wraps <section> in a pin-spacer, reparenting it away
    // from React. This shell stays React's child so unmount has a node to remove.
    <div className="track-shell">
      <section className="track" data-track aria-labelledby="selected">
        <div className="track-head wrap">
          <div>
            <p className="eyebrow">Selected works</p>
            <h2 id="selected">
              Six paintings, <span className="script">up close.</span>
            </h2>
          </div>
          <p className="track-hint" aria-hidden="true">
            Scroll →
          </p>
        </div>

        <div className="track-rail" data-track-rail>
          {works.map((art, i) => (
            <Link key={art.slug} href={`/artworks/${art.slug}`} className="track-item">
              <span className="track-index">{String(i + 1).padStart(2, '0')}</span>
              <div
                className="track-frame"
                style={{ aspectRatio: art.ratio, '--ratio': art.ratio } as React.CSSProperties}
              >
                <Image
                  src={art.file}
                  alt={art.medium ? `${art.title} — ${art.medium}` : art.title}
                  fill
                  sizes="(max-width: 900px) 80vw, 40vw"
                />
              </div>
              <div className="track-meta">
                <h3>{art.title}</h3>
                <p>
                  {[art.medium, art.size].filter(Boolean).join(' · ') || 'Fanart'}
                  {art.price !== undefined && <span>{usd(art.price)}</span>}
                </p>
              </div>
            </Link>
          ))}

          <Link href="/artworks" className="track-end">
            <span className="script">See all fifteen</span>
            <span className="track-end-line" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
