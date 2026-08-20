import Link from 'next/link';
import Wordmark from './Wordmark';
import { EMAIL, INSTAGRAM_URL, whatsappUrl } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Wordmark variant="footer" />
            <p className="prose" style={{ marginTop: '1.5rem', maxWidth: '30ch' }}>
              Original paintings from a studio in Kolkata. Shipped worldwide, packed by hand.
            </p>
          </div>
          <nav aria-label="Browse">
            <Link href="/artworks">Artworks</Link>
            <Link href="/collections">Collections</Link>
            <Link href="/about">About Manamita</Link>
          </nav>
          <nav aria-label="Work together">
            <Link href="/commissions">Commissions</Link>
            <Link href="/testimonials">Collector stories</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <nav aria-label="Elsewhere">
            <a href={INSTAGRAM_URL} rel="me noreferrer" target="_blank">
              Instagram
            </a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={whatsappUrl('Hi Manamita! I found your paintings on artbeatify.com.')} rel="noreferrer" target="_blank">
              WhatsApp
            </a>
          </nav>
        </div>
        <div className="footer-legal">
          <span>© {new Date().getFullYear()} Manamita Datta. All artwork rights reserved.</span>
          <span className="footer-credit">
            Designed and developed by{' '}
            <a href="https://webnxt.co" target="_blank" rel="noreferrer">
              WebNxt
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
