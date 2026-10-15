import Link from 'next/link';
import PageHead from '@/components/PageHead';

export default function NotFound() {
  return (
    <PageHead
      eyebrow="Nothing here"
      meta="Error 404"
      title={<>This wall is <span className="script">empty.</span></>}
      lede="The page moved, or the painting found a home and left."
    >
      <p style={{ marginTop: '2.5rem' }}>
        <Link className="btn" href="/artworks">
          Browse the artworks
        </Link>
      </p>
    </PageHead>
  );
}
