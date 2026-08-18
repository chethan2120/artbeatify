import type { MetadataRoute } from 'next';
import { artworks } from '@/lib/artworks';
import { collections } from '@/lib/collections';

const base = 'https://artbeatify.com';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/artworks', '/collections', '/about', '/commissions', '/testimonials', '/contact'];
  return [
    ...pages.map((p) => ({ url: `${base}${p}` })),
    ...collections.map((c) => ({ url: `${base}/collections/${c.id}` })),
    ...artworks.map((a) => ({ url: `${base}/artworks/${a.slug}` })),
  ];
}
