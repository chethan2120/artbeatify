import Image from 'next/image';
import Link from 'next/link';
import { testimonials } from '@/lib/testimonials';
import { artworks, bySlug } from '@/lib/artworks';

export default function Testimonials({
  limit,
  variant = 'grid',
}: {
  limit?: number;
  variant?: 'grid' | 'ledger';
}) {
  const list = limit ? testimonials.slice(0, limit) : testimonials;

  if (variant === 'ledger') {
    return (
      <div className="ledger-stories">
        {list.map((t, index) => {
          const art = (t.artworkSlug ? bySlug(t.artworkSlug) : undefined) ?? artworks[index % artworks.length];
          const number = String(index + 1).padStart(2, '0');

          return (
            <figure className="ledger-row" id={`collector-${index + 1}`} key={t.name}>
              <span className="ledger-number" aria-hidden="true">{number}</span>
              <div className="ledger-quote">
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <i aria-hidden="true" />
                  <strong>{t.name}</strong> <span>· {t.place}</span>
                </figcaption>
              </div>
              {art && (
                <Link className="ledger-art" href={`/artworks/${art.slug}`} aria-label={`View ${art.title}`}>
                  <Image
                    src={art.file}
                    alt={art.title}
                    width={360}
                    height={360}
                    sizes="(max-width: 720px) 34vw, 13vw"
                  />
                </Link>
              )}
            </figure>
          );
        })}
      </div>
    );
  }

  return (
    <div className="quotes reveal" data-reveal="stagger">
      {list.map((t) => {
        const art = t.artworkSlug ? bySlug(t.artworkSlug) : undefined;
        return (
          <figure className="quote" key={t.name}>
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>
              <strong>{t.name}</strong> · {t.place}
            </figcaption>
            {art && (
              <Link className="quote-art" href={`/artworks/${art.slug}`}>
                <Image src={art.file} alt="" width={56} height={56} />
                <span>{art.title}</span>
              </Link>
            )}
          </figure>
        );
      })}
    </div>
  );
}
