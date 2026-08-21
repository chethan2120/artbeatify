import Image from 'next/image';
import Link from 'next/link';
import CollectorStoryVisual from '@/components/CollectorStoryVisual';
import { testimonials } from '@/lib/testimonials';
import { bySlug } from '@/lib/artworks';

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
          const art = t.artworkSlug ? bySlug(t.artworkSlug) : undefined;
          const number = String(index + 1).padStart(2, '0');
          const imageSrc = t.photo ?? art?.file;
          const imageAlt = t.photo ? `${t.name}'s painting at home` : art?.title ?? '';

          return (
            <figure
              className={`ledger-story${index % 2 === 1 ? ' ledger-story--flip' : ''}`}
              id={`collector-${index + 1}`}
              key={`${t.name}-${t.place}`}
            >
              <span className="ledger-number" aria-hidden="true">
                {number}
              </span>
              <div className="ledger-body">
                <div className="ledger-quote">
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    <i aria-hidden="true" />
                    <strong>{t.name}</strong> <span>· {t.place}</span>
                  </figcaption>
                </div>
                {imageSrc && (
                  <CollectorStoryVisual
                    src={imageSrc}
                    alt={imageAlt}
                    href={art ? `/artworks/${art.slug}` : undefined}
                    artTitle={art?.title}
                  />
                )}
              </div>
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
        const thumbSrc = t.photo ?? art?.file;
        return (
          <figure className="quote" key={`${t.name}-${t.place}`}>
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>
              <strong>{t.name}</strong> · {t.place}
            </figcaption>
            {thumbSrc && art && (
              <Link className="quote-art" href={`/artworks/${art.slug}`}>
                <Image src={thumbSrc} alt="" width={56} height={56} />
                <span>{art.title}</span>
              </Link>
            )}
            {thumbSrc && !art && (
              <div className="quote-art">
                <Image src={thumbSrc} alt="" width={56} height={56} />
              </div>
            )}
          </figure>
        );
      })}
    </div>
  );
}
