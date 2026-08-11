import Image from 'next/image';
import Link from 'next/link';
import { testimonials } from '@/lib/testimonials';
import { bySlug } from '@/lib/artworks';

export default function Testimonials({ limit }: { limit?: number }) {
  const list = limit ? testimonials.slice(0, limit) : testimonials;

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
