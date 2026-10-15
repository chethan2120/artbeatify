import type { MetadataRoute } from 'next';
import { artworks } from '@/lib/artworks';
import { collections } from '@/lib/collections';

const base = 'https://artbeatify.com';

export const dynamic = 'force-static';

const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/artworks', '/collections', '/about', '/commissions', '/testimonials', '/contact'];
  return [
    ...pages.map((p) => ({ url: `${base}${p}/`, lastModified, changeFrequency: 'monthly' as const, priority: p === '' ? 1 : 0.8 })),
    ...collections.map((c) => ({ url: `${base}/collections/${c.id}/`, lastModified, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...artworks.map((a) => ({ url: `${base}/artworks/${a.slug}/`, lastModified, changeFrequency: 'monthly' as const, priority: 0.6 })),
  ];
}
