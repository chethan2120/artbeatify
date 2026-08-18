import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import Newsletter from '@/components/Newsletter';

export const metadata: Metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact',
  description: 'Enquire about an available painting, shipping, or an exhibition.',
};

export default function ContactPage() {
  return (
    <>
      <section className="wrap pagehead">
        <p className="eyebrow">Contact</p>
        <h1>
          Say <span className="script">hello.</span>
        </h1>
        <p className="lede">
          For available paintings, shipping questions, exhibitions and press. For new work, the{' '}
          <Link href="/commissions" className="script" style={{ textDecoration: 'none' }}>
            commission page
          </Link>{' '}
          asks the right questions.
        </p>
      </section>

      <section className="wrap split" style={{ paddingBottom: 'var(--section)', alignItems: 'start' }}>
        <div className="prose">
          <dl className="spec" style={{ marginTop: 0 }}>
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:hello@artbeatify.com">hello@artbeatify.com</a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href="https://wa.me/910000000000" target="_blank" rel="noreferrer">
                  Message the studio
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
