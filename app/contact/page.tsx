import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import { EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, whatsappUrl } from '@/lib/site';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import Newsletter from '@/components/Newsletter';

export const metadata: Metadata = {
  alternates: { canonical: '/contact/' },
  title: 'Contact',
  description: 'Enquire about an available painting, shipping, or an exhibition.',
};

export default function ContactPage() {
  return (
    <>
      <PageHead
        eyebrow="Contact"
        meta="Replies in 2–3 days"
        title={<>Say <span className="script">hello.</span></>}
        lede={
          <>
            For available paintings, shipping questions, exhibitions and press. For new work, the{' '}
            <Link href="/commissions" className="script" style={{ textDecoration: 'none' }}>
              commission page
            </Link>{' '}
            asks the right questions.
          </>
        }
      />

      <section className="wrap split" style={{ paddingBottom: 'var(--section)', alignItems: 'start' }}>
        <div className="prose">
          <dl className="spec" style={{ marginTop: 0 }}>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a
                  href={whatsappUrl('Hi Manamita! I found your paintings on artbeatify.com.')}
                  target="_blank"
                  rel="noreferrer"
                >
                  Message the studio
                </a>
              </dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                  {INSTAGRAM_HANDLE}
                </a>
              </dd>
            </div>
            <div>
              <dt>Studio</dt>
              <dd>Kolkata, India</dd>
            </div>
            <div>
              <dt>Replies</dt>
              <dd>Two to three days</dd>
            </div>
          </dl>
          <p style={{ marginTop: '2rem' }}>
            Studio visits are by appointment. Say when you are in the city and Manamita will find an
            afternoon.
          </p>
        </div>

        <ContactForm />
      </section>

      <Newsletter />
    </>
  );
}
