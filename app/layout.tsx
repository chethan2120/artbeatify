import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import WhatsAppFab from '@/components/WhatsAppFab';
import { EMAIL, INSTAGRAM_URL } from '@/lib/site';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-cormorant',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://artbeatify.com'),
  title: {
    default: 'ARTbeatify — paintings by Manamita Datta',
    template: '%s · ARTbeatify',
  },
  description:
    'Original paintings by Manamita Datta, made from memory, nature and the quiet emotions between moments. Collections, commissions and collector stories.',
  alternates: { canonical: '/' },
  keywords: [
    'Manamita Datta',
    'ARTbeatify',
    'original paintings',
    'buy paintings online India',
    'oil painting artist Kolkata',
    'acrylic painting',
    'semi-realism art',
    'contemporary Indian art',
    'commission a painting',
    'book cover art',
  ],
  openGraph: {
    title: 'ARTbeatify — paintings by Manamita Datta',
    description:
      'Heart beats ART. Semi-realism and contemporary painting in oil and acrylic, from a studio in Kolkata.',
    type: 'website',
    siteName: 'ARTbeatify',
    locale: 'en_IN',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARTbeatify — paintings by Manamita Datta',
    description:
      'Original oil and acrylic paintings, collections, commissions and collector stories.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {/* Header sits outside the smooth wrapper — ScrollSmoother transforms
            its content, which would break a sticky or fixed child. */}
        <Header />
        <div id="smooth-wrapper">
          <div id="smooth-content">
            <main id="main">{children}</main>
            <Footer />
          </div>
        </div>
        <WhatsAppFab />
        <Motion />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                '@id': 'https://artbeatify.com/#website',
                name: 'ARTbeatify',
                alternateName: ['Artbeatify', 'artbeatify_', 'ARTbeatify by Manamita Datta'],
                url: 'https://artbeatify.com',
                inLanguage: 'en',
                publisher: { '@id': 'https://artbeatify.com/#artist' },
              },
              {
                '@context': 'https://schema.org',
                '@type': ['Person', 'Painter'],
                '@id': 'https://artbeatify.com/#artist',
                name: 'Manamita Datta',
                alternateName: 'ARTbeatify',
                jobTitle: 'Artist',
                email: EMAIL,
                url: 'https://artbeatify.com/about/',
                image: 'https://artbeatify.com/opengraph-image.jpg',
                description:
                  'Painter working in oil and acrylic, between semi-realism and contemporary art, from a studio in Kolkata, India.',
                address: { '@type': 'PostalAddress', addressLocality: 'Kolkata', addressCountry: 'IN' },
                sameAs: [INSTAGRAM_URL],
                knowsAbout: ['Oil painting', 'Acrylic painting', 'Portrait commissions', 'Book cover art'],
              },
            ]),
          }}
        />
      </body>
    </html>
  );
}
