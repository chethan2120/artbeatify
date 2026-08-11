import type { Metadata } from 'next';
import Image from 'next/image';
import { bySlug } from '@/lib/artworks';
import CommissionForm from '@/components/CommissionForm';
import Newsletter from '@/components/Newsletter';
import Pulse from '@/components/Pulse';

export const metadata: Metadata = {
  title: 'Commissions',
  description:
    'Commission an original painting from Manamita Datta. Describe the work in a few sentences — she replies personally.',
};

const reference = bySlug('courtyard-before-rain')!;

export default function CommissionsPage() {
  return (
    <>
      <section className="wrap pagehead">
        <p className="eyebrow">Commissions</p>
        <h1>
          Tell me what you <span className="script">want painted.</span>
        </h1>
        <p className="lede">
          A few sentences is enough. Manamita reads every message herself and writes back to talk
          through size, medium, timing and price.
        </p>
      </section>

      <section className="wrap split" style={{ paddingBottom: 'var(--section)', alignItems: 'start' }}>
        <div className="reveal" data-reveal>
          <figure className="figure figure--portrait" style={{ margin: 0 }}>
            <Image
              src={reference.file}
              alt="Courtyard Before Rain — a commission that began as one sentence"
              width={900}
              height={1200}
              sizes="(max-width: 860px) 100vw, 40vw"
            />
            <figcaption>
              “My grandmother’s courtyard, without being a picture of it.” — the whole brief for this
              painting.
            </figcaption>
          </figure>
          <div style={{ marginTop: '2.5rem', maxWidth: 200 }}>
            <Pulse />
          </div>
        </div>

        <div className="reveal" data-reveal>
          <CommissionForm />
        </div>
      </section>

      <Newsletter />
    </>
  );
}
