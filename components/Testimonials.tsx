import Link from 'next/link';
import CollectorStoryVisual from '@/components/CollectorStoryVisual';
import QuoteRow from '@/components/QuoteRow';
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

  // Starting widths: longer quote, wider column. QuoteRow fine-tunes them in the browser.
  const columns = list.map((t) => `minmax(min(14rem, 100%), ${t.quote.length}fr)`).join(' ');

  return (
    <QuoteRow columns={columns}>
      {list.map((t, index) => (
        <figure className="quote" key={`${t.name}-${t.place}`}>
          <blockquote>“{t.quote}”</blockquote>
          <figcaption>
            {/* Covers the whole card: opens this story, with its photo, on the stories page. */}
            <Link className="quote-link" href={`/testimonials/#collector-${index + 1}`}>
              <strong>{t.name}</strong> · {t.place}
            </Link>
          </figcaption>
        </figure>
      ))}
    </QuoteRow>
  );
}
