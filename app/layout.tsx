import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope, Parisienne } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-cormorant',
  display: 'swap',
});

const parisienne = Parisienne({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-parisienne',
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
  openGraph: {
    title: 'ARTbeatify — paintings by Manamita Datta',
    description: 'Art with a pulse. Original paintings from a studio in Kolkata.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${parisienne.variable} ${manrope.variable}`}>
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
        <Motion />
      </body>
    </html>
  );
}
