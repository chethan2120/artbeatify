import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Image from 'next/image';
import CommissionForm from '@/components/CommissionForm';
import Newsletter from '@/components/Newsletter';
import Pulse from '@/components/Pulse';

export const metadata: Metadata = {
  alternates: { canonical: '/commissions' },
  title: 'Commissions',
  description:
    'Commission an original painting from Manamita Datta. Describe the work in a few sentences — she replies personally.',
};

const reference = '/decor/commission.webp';

export default function CommissionsPage() {
  return (
    <>
      <PageHead
        eyebrow="Commissions"
        meta="Replies in 2–3 days"
        title={<>Tell me what you <span className="script">want painted.</span></>}
        lede={
          <>
            A few sentences is enough. Manamita reads every message herself and writes back to talk
          through size, medium, timing and price.
          </>
        }
      />

      <section className="wrap split" style={{ paddingBottom: 'var(--section)', alignItems: 'start' }}>
        <div className="reveal" data-reveal>
          <figure className="figure figure--portrait" style={{ margin: 0 }}>
            <Image
              src={reference}
              alt="Courtyard Before Rain — a commission that began as one sentence"
              width={900}
              height={1200}
              sizes="(max-width: 860px) 100vw, 40vw"
            />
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
