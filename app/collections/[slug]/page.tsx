import Link from 'next/link';
import PageHead from '@/components/PageHead';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { collections, collectionById } from '@/lib/collections';
import { byCollection } from '@/lib/artworks';
import ArtworkCard from '@/components/ArtworkCard';
import Newsletter from '@/components/Newsletter';
import Pulse from '@/components/Pulse';
import { OPEN_GRAPH } from '@/lib/site';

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
    alternates: { canonical: `/collections/${c.id}/` },
    openGraph: { ...OPEN_GRAPH, url: `/collections/${c.id}/`, images: [c.cover] },
  };
}

export default async function CollectionPage({ params }: Props) {
  const collection = collectionById((await params).slug);
  if (!collection) notFound();

  const works = byCollection(collection.id);

  return (
    <>
      <PageHead
        eyebrow={
          <Link href="/collections" style={{ color: 'inherit' }}>
            Collections
          </Link>
        }
        meta={<>{collection.years} · {works.length} works</>}
        title={<>{collection.title}</>}
        lede={collection.script}
      >
        <div className="prose masthead-note">
          <p>{collection.statement}</p>
        </div>
        <div className="masthead-pulse">
          <Pulse />
        </div>
      </PageHead>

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
