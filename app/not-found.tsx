import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap pagehead" style={{ minHeight: '60svh' }}>
      <p className="eyebrow">Nothing here</p>
      <h1>
        This wall is <span className="script">empty.</span>
      </h1>
      <p className="lede">The page moved, or the painting found a home and left.</p>
      <p style={{ marginTop: '2.5rem' }}>
        <Link className="btn" href="/artworks">
          Browse the artworks
        </Link>
      </p>
    </section>
  );
}
