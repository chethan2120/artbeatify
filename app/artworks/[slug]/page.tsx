import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { artworks, bySlug, byCollection, buyUrl, enquiryUrl } from '@/lib/artworks';
import { OPEN_GRAPH, usd } from '@/lib/site';
import { collectionById } from '@/lib/collections';
import ArtworkCard from '@/components/ArtworkCard';
import ArtworkCarousel from '@/components/ArtworkCarousel';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return artworks.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const art = bySlug((await params).slug);
  if (!art) return {};
  return {
    title: `${art.title} — ${art.medium || 'painting'} by Manamita Datta`,
    description:
      art.note ||
      `${[`${art.title} (${art.year})`, art.medium, art.size].filter(Boolean).join(', ')} — an original painting by Manamita Datta.`,
    alternates: { canonical: `/artworks/${art.slug}/` },
    openGraph: { ...OPEN_GRAPH, url: `/artworks/${art.slug}/`, images: [art.file] },
  };
}

const statusCopy = {
  available: 'Available',
  reserved: 'Reserved',
  sold: 'Sold — a similar work can be commissioned',
  commissioned: 'Painted on commission — not for sale',
} as const;

export default async function ArtworkPage({ params }: Props) {
  const art = bySlug((await params).slug);
  if (!art) notFound();

  const collection = collectionById(art.collection)!;
  const homes = [collection, ...(art.alsoIn ?? []).flatMap((id) => {
    const extra = collectionById(id);
    return extra ? [extra] : [];
  })];
  const siblings = byCollection(art.collection).filter((a) => a.slug !== art.slug).slice(0, 3);
  const artworkIndex = artworks.findIndex((item) => item.slug === art.slug);
  const previous = artworks[(artworkIndex - 1 + artworks.length) % artworks.length];
  const next = artworks[(artworkIndex + 1) % artworks.length];
  const sequence = String(artworkIndex + 1).padStart(2, '0');

  const url = `https://artbeatify.com/artworks/${art.slug}/`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VisualArtwork',
    name: art.title,
    url,
    image: `https://artbeatify.com${art.file}`,
    description: art.note || `${art.title} — ${art.medium || 'painting'} by Manamita Datta.`,
    artform: 'Painting',
    artMedium: art.medium || undefined,
    size: art.size || undefined,
    dateCreated: String(art.year),
    creator: { '@id': 'https://artbeatify.com/#artist' },
    isPartOf: { '@type': 'CollectionPage', name: collection.title, url: `https://artbeatify.com/collections/${collection.id}/` },
    ...(art.price !== undefined && {
      offers: {
        '@type': 'Offer',
        url,
        price: art.price,
        priceCurrency: 'USD',
        availability:
          art.status === 'available'
            ? 'https://schema.org/InStock'
            : art.status === 'reserved'
              ? 'https://schema.org/PreOrder'
              : 'https://schema.org/SoldOut',
        seller: { '@id': 'https://artbeatify.com/#artist' },
      },
    }),
  };
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://artbeatify.com/' },
      { '@type': 'ListItem', position: 2, name: 'Artworks', item: 'https://artbeatify.com/artworks/' },
      { '@type': 'ListItem', position: 3, name: art.title, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbs]) }}
      />
      <section className="museum-detail" aria-labelledby="artwork-title">
        <header className="museum-title">
          <Link className="museum-back" href="/artworks">All artworks</Link>
          <p>Work {sequence} / {String(artworks.length).padStart(2, '0')}</p>
          <h1 id="artwork-title">{art.title}</h1>
          <div className="museum-title-rule" aria-hidden="true">
            <span />
            <svg viewBox="0 0 40 22" width="30" focusable="false">
              <path d="M20 21c0-7 3-12 8-15-1 6-3 10-8 15Zm0 0c0-7-3-12-8-15 1 6 3 10 8 15Zm0 0c2-6 6-9 12-10-3 5-7 8-12 10Zm0 0c-2-6-6-9-12-10 3 5 7 8 12 10Zm0 0c0-8 0-14 0-19 0 5 0 11 0 19Z" />
            </svg>
            <span />
          </div>
        </header>

        <div className="museum-art reveal" data-reveal="image">
          <ArtworkCarousel
            images={[art.file, ...(art.gallery ?? [])]}
            alt={[art.title, art.medium, art.size].filter(Boolean).join(' — ')}
            ratio={art.ratio}
          />
        </div>

        <aside className="museum-story">
          <p className="museum-story-label">The story</p>
          {art.note ? <p>{art.note}</p> : <p>{art.title} belongs to Manamita’s ongoing exploration of memory, feeling and the quiet detail held inside a painted surface.</p>}

          <dl className="museum-spec">
            <div><dt>Year</dt><dd>{art.year}</dd></div>
            {art.medium && <div><dt>Medium</dt><dd>{art.medium}</dd></div>}
            {art.size && <div><dt>Dimensions</dt><dd>{art.size}</dd></div>}
            <div><dt>Status</dt><dd className={art.status === 'sold' ? 'tag-sold' : undefined}>{statusCopy[art.status]}</dd></div>
            {art.price !== undefined && (
              <div className="museum-price"><dt>Price</dt><dd>{usd(art.price)}</dd></div>
            )}
          </dl>

          <div className="museum-actions">
            {art.status === 'available' && art.price !== undefined && (
              <a className="btn museum-buy" href={buyUrl(art)} target="_blank" rel="noreferrer">
                Buy now <span aria-hidden="true">→</span>
              </a>
            )}
            <Link className="btn btn--ghost" href="/commissions">
              Commission something similar
            </Link>
          </div>

          <a className="museum-enquire" href={enquiryUrl(art)} target="_blank" rel="noreferrer">
            {art.status === 'available' ? 'Enquire about this artwork' : 'Ask about something similar'} <span aria-hidden="true">→</span>
          </a>
          <p className="museum-collection">
            From{' '}
            {homes.map((c, i) => (
              <span key={c.id}>
                {i > 0 ? ' · ' : null}
                <Link href={`/collections/${c.id}`} style={{ color: 'inherit' }}>
                  {c.title}
                </Link>
              </span>
            ))}
          </p>
        </aside>

        <nav className="museum-pager" aria-label="Artwork navigation">
          <Link href={`/artworks/${previous.slug}`}>
            <i aria-hidden="true">←</i>
            <em><span>Previous</span><b>{previous.title}</b></em>
          </Link>
          <span className="museum-pager-count">
            {sequence}<i aria-hidden="true">/</i>{String(artworks.length).padStart(2, '0')}
          </span>
          <Link href={`/artworks/${next.slug}`}>
            <em><span>Next</span><b>{next.title}</b></em>
            <i aria-hidden="true">→</i>
          </Link>
        </nav>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="more">
        <div className="wrap">
          <hr className="rule" style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }} />
          <h2 id="more" style={{ fontSize: 'var(--step-2)', marginBottom: '2.5rem' }}>
            More from <span className="script">{collection.title}</span>
          </h2>
          <div className="grid reveal" data-reveal="stagger">
            {siblings.map((a) => (
              <ArtworkCard key={a.slug} art={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
