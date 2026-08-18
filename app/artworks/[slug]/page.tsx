import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { artworks, bySlug, byCollection } from '@/lib/artworks';
import { collectionById } from '@/lib/collections';
import ArtworkCard from '@/components/ArtworkCard';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return artworks.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const art = bySlug((await params).slug);
  if (!art) return {};
  return {
    title: art.title,
    description: art.note,
    alternates: { canonical: `/artworks/${art.slug}` },
    openGraph: { images: [art.file] },
  };
}

const statusCopy = {
  available: 'Available',
  reserved: 'Reserved',
  sold: 'Sold — a similar work can be commissioned',
} as const;

export default async function ArtworkPage({ params }: Props) {
  const art = bySlug((await params).slug);
  if (!art) notFound();

  const collection = collectionById(art.collection)!;
  const siblings = byCollection(art.collection).filter((a) => a.slug !== art.slug).slice(0, 3);

  return (
    <>
      <section className="wrap" style={{ paddingBlock: 'clamp(2rem, 5vw, 4rem)' }}>
        <Link className="link" href="/artworks">
          ← All artworks
        </Link>
      </section>

      <section className="wrap detail" style={{ paddingBottom: 'var(--section)' }}>
        <div className="reveal" data-reveal="image">
          <Image
            src={art.file}
            alt={[art.title, art.medium, art.size].filter(Boolean).join(' — ')}
            width={Math.round(1400 * art.ratio)}
            height={1400}
            priority
            sizes="(max-width: 900px) 100vw, 60vw"
            style={{ width: 'auto', height: 'auto', maxWidth: '100%', maxHeight: '82vh' }}
          />
        </div>

        <div className="detail-side">
          <p className="eyebrow">
            <Link href={`/collections/${collection.id}`} style={{ color: 'inherit' }}>
              {collection.title}
            </Link>
          </p>
          <h1 className="script" style={{ fontSize: 'var(--step-3)', lineHeight: 1.05 }}>
            {art.title}
          </h1>
          {art.note && (
            <p className="prose" style={{ marginTop: '1.5rem' }}>
              {art.note}
            </p>
          )}

          <dl className="spec">
            <div>
              <dt>Year</dt>
              <dd>{art.year}</dd>
            </div>
            {art.medium && (
              <div>
                <dt>Medium</dt>
                <dd>{art.medium}</dd>
              </div>
            )}
            {art.size && (
              <div>
                <dt>Size</dt>
                <dd>{art.size}</dd>
              </div>
            )}
            <div>
              <dt>Status</dt>
              <dd className={art.status === 'sold' ? 'tag-sold' : undefined}>
                {statusCopy[art.status]}
              </dd>
            </div>
          </dl>

          <p style={{ marginTop: '2.5rem' }}>
            <Link className="btn" href={art.status === 'available' ? '/contact' : '/commissions'}>
              {art.status === 'available' ? 'Enquire about this painting' : 'Commission something like it'}
            </Link>
          </p>
          <p className="prose" style={{ marginTop: '1.25rem', fontSize: 'var(--step--1)' }}>
            Unframed, shipped rolled or stretched depending on size. Worldwide delivery quoted per
            destination.
          </p>
        </div>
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
