import Image from 'next/image';
import PageHead from '@/components/PageHead';
import Link from 'next/link';
import type { Metadata } from 'next';
import { categories, byCategory, collections } from '@/lib/collections';
import Newsletter from '@/components/Newsletter';

export const metadata: Metadata = {
  alternates: { canonical: '/collections/' },
  title: 'Collections',
  description:
    'Collections by Manamita Datta, grouped into original works and commissioned works.',
};

export default function CollectionsPage() {
  return (
    <>
      <PageHead
        eyebrow="Collections"
        meta={<>{collections.length} bodies of work</>}
        title={<>Ways of <span className="script">looking.</span></>}
        lede={
          <>
            Original paintings in oil and acrylic, a fanart collection made purely for the love of the
          stories behind it, commissioned work as it is finished, and cover art for books and records.
          </>
        }
      />

      {categories.map((cat) => (
        <section
          key={cat.id}
          className="wrap"
          style={{ paddingBottom: 'var(--section)' }}
          aria-labelledby={`cat-${cat.id}`}
        >
          <h2
            id={`cat-${cat.id}`}
            className="reveal"
            data-reveal
            style={{ fontSize: 'var(--step-2)', marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)' }}
          >
            {cat.title}
          </h2>
          {byCategory(cat.id).length === 0 && (
            <p className="prose reveal" data-reveal style={{ color: 'var(--ink-40)' }}>
              Nothing here yet — new work is added as it is finished.
            </p>
          )}
          <div className="coll reveal" data-reveal="stagger">
            {byCategory(cat.id).map((c) => (
              <Link key={c.id} href={`/collections/${c.id}`} className="coll-card">
                <Image src={c.cover} alt={`${c.title} — paintings by Manamita Datta`} fill sizes="(max-width: 780px) 100vw, 50vw" />
                <div className="coll-body">
                  <p className="script">{c.script}</p>
                  <h3>{c.title}</h3>
                  <p>{c.blurb}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <Newsletter />
    </>
  );
}
