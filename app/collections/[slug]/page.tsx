import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { collections, collectionById } from '@/lib/collections';
import { byCollection } from '@/lib/artworks';
import ArtworkCard from '@/components/ArtworkCard';
import Newsletter from '@/components/Newsletter';
import Pulse from '@/components/Pulse';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = collectionById((await params).slug);
  if (!c) return {};
  return {
    title: c.title,
    description: c.blurb,
    alternates: { canonical: `/collections/${c.id}` },
    openGraph: { images: [c.cover] },
  };
}

export default async function CollectionPage({ params }: Props) {
  const collection = collectionById((await params).slug);
  if (!collection) notFound();

  const works = byCollection(collection.id);

  return (
    <>
      <section className="wrap pagehead">
        <p className="eyebrow">
          <Link href="/collections" style={{ color: 'inherit' }}>
            Collections
          </Link>{' '}
          · {collection.years}
        </p>
        <h1>
          {collection.title}
        </h1>
        <p className="script" style={{ fontSize: 'var(--step-2)', marginTop: '0.5rem' }}>
          {collection.script}
        </p>
        <div className="prose" style={{ marginTop: '2rem' }}>
          <p>{collection.statement}</p>
        </div>
        <div style={{ marginTop: '2.5rem', maxWidth: 220 }}>
          <Pulse />
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 'var(--section)' }}>
        <div className="grid reveal" data-reveal="stagger">
          {works.map((art, i) => (
            <ArtworkCard key={art.slug} art={art} priority={i < 2} />
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}
