import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { collections } from '@/lib/collections';
import Newsletter from '@/components/Newsletter';

export const metadata: Metadata = {
  title: 'Collections',
  description:
    'Six collections by Manamita Datta: Monsoon Reveries, Bengal Light, Botanical Pulse, Women & Inner Worlds, Indigo Nocturnes and Small Joys.',
};

export default function CollectionsPage() {
  return (
    <>
      <section className="wrap pagehead">
        <p className="eyebrow">Collections</p>
        <h1>
          Six ways of <span className="script">looking.</span>
        </h1>
        <p className="lede">
          Each collection began as a season, a street or a state of mind, and stayed open until it
          had six paintings to say.
        </p>
      </section>

      <section className="wrap" style={{ paddingBottom: 'var(--section)' }}>
        <div className="coll reveal" data-reveal="stagger">
          {collections.map((c) => (
            <Link key={c.id} href={`/collections/${c.id}`} className="coll-card">
              <Image src={c.cover} alt="" fill sizes="(max-width: 780px) 100vw, 50vw" />
              <div className="coll-body">
                <p className="script">{c.script}</p>
                <h3>{c.title}</h3>
                <p>{c.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}
