import { inr, whatsappUrl } from '@/lib/site';

export type Orientation = 'portrait' | 'landscape' | 'square';

export type Artwork = {
  slug: string;
  title: string;
  collection: string;
  file: string;
  orientation: Orientation;
  /** width / height of the source file, so the card frame matches the painting exactly. */
  ratio: number;
  year: number;
  medium: string;
  size: string;
  status: 'available' | 'reserved' | 'sold';
  /** Asking price in INR. Placeholder figures — Manamita confirms on WhatsApp. */
  price: number;
  note: string;
};

const ratios: Record<string, number> = {
  'event-of-ghadeer': 1.492,
  'fanart-01': 0.7081,
  'fanart-02': 0.7081,
  'fanart-03': 1.4147,
  'fanart-04': 0.7081,
  'fanart-05': 0.7081,
  'fanart-06': 0.7981,
  'fanart-07': 0.7887,
  'acceptance': 0.8189,
  'beneath-the-promises': 0.7913,
  'one-more-dance': 0.7456,
  'paint': 1.345,
  'phoenixs-tear': 0.5622,
  'shanti-shakti': 0.7805,
  'universe': 0.8311
};

/* Placeholder prices, roughly scaled by size and medium so the numbers read
   sensibly. Replace with the artist's real figures before launch. */
const prices: Record<string, number> = {
  'acceptance': 12000,
  'shanti-shakti': 26000,
  'phoenixs-tear': 18000,
  'beneath-the-promises': 32000,
  'paint': 16000,
  'one-more-dance': 19000,
  'universe': 12000,
  'event-of-ghadeer': 48000,
  'fanart-01': 6500,
  'fanart-02': 6500,
  'fanart-03': 7500,
  'fanart-04': 6500,
  'fanart-05': 6500,
  'fanart-06': 7000,
  'fanart-07': 7000,
};

const w = (
  collection: string,
  slug: string,
  title: string,
  orientation: Orientation,
  year: number,
  medium: string,
  size: string,
  status: Artwork['status'],
  note: string,
): Artwork => ({
  slug,
  title,
  collection,
  file: `/art/${collection}/${slug}.jpg`,
  orientation,
  ratio: ratios[slug],
  price: prices[slug],
  year,
  medium,
  size,
  status,
  note,
});

export const artworks: Artwork[] = [
  // Originals
  w('originals', 'acceptance', 'Acceptance', 'portrait', 2025, 'Acrylic on canvas', '12 × 10 in', 'available',
    'A quiet conversation between light and storm. Acceptance captures the moment we stop resisting what we cannot control. Dark, brooding clouds give way to a single beam of golden light, reminding us that hope does not always erase the darkness — it simply learns to exist within it. This painting reflects the calm that follows surrender, where peace is found not in perfect skies, but in embracing every passing season.'),
  w('originals', 'shanti-shakti', 'Shanti Shakti', 'portrait', 2025, 'Oil on canvas', '18 × 16 in', 'available',
    '“शान्तिशक्ति” represents the harmony of calmness and divine strength. The golden luminous face, serene gaze, and heritage-inspired detailing symbolize sacred energy, inner authority, and the philosophy that true power often resides in quiet composure and grace. This artwork of Durga is created with reference from a real photograph while preserving a traditional, ancient murti-style interpretation — the original facial structure and expression remain as a base reference, artistically transformed toward a spiritual, timeless aesthetic rather than a realistic portrait.'),
  w('originals', 'phoenixs-tear', 'Phoenix’s Tear', 'portrait', 2025, 'Acrylic on canvas', '16 × 12 in', 'available',
    'Phoenix’s Tear portrays the sacred moment inspired by Harry Potter, where the loyal phoenix sheds a tear to heal Harry — a tear born not of sorrow, but of faith and unwavering love. The painting reflects how love and faith are often intertwined with tears, both in myth and in human relationships, where vulnerability becomes strength and healing begins the moment trust is deep enough to let emotions flow.'),
  w('originals', 'beneath-the-promises', 'Beneath the Promises', 'portrait', 2025, 'Oil on canvas board', '20 × 18 in', 'available', ''),
  w('originals', 'paint', 'Paint', 'landscape', 2025, 'Acrylic on canvas', '16 × 12 in', 'available', ''),
  w('originals', 'one-more-dance', 'One More Dance', 'portrait', 2025, 'Oil on canvas', '16 × 12 in', 'available', ''),
  w('originals', 'universe', 'Universe', 'portrait', 2025, 'Oil on canvas', '12 × 10 in', 'available', ''),
  w('originals', 'event-of-ghadeer', 'Event of Ghadeer', 'landscape', 2025, 'Oil and acrylic on canvas', '3 × 2 ft', 'available', ''),

  // Fanart
  w('fanart', 'fanart-01', 'Fanart I', 'portrait', 2025, '', '', 'available', ''),
  w('fanart', 'fanart-02', 'Fanart II', 'portrait', 2025, '', '', 'available', ''),
  w('fanart', 'fanart-03', 'Fanart III', 'landscape', 2025, '', '', 'available', ''),
  w('fanart', 'fanart-04', 'Fanart IV', 'portrait', 2025, '', '', 'available', ''),
  w('fanart', 'fanart-05', 'Fanart V', 'portrait', 2025, '', '', 'available', ''),
  w('fanart', 'fanart-06', 'Fanart VI', 'portrait', 2025, '', '', 'available', ''),
  w('fanart', 'fanart-07', 'Fanart VII', 'portrait', 2025, '', '', 'available', ''),
];

export const bySlug = (slug: string) => artworks.find((a) => a.slug === slug);
export const byCollection = (id: string) => artworks.filter((a) => a.collection === id);
export const featured = () =>
  ['acceptance', 'shanti-shakti', 'phoenixs-tear', 'beneath-the-promises', 'paint', 'universe']
    .map((s) => bySlug(s)!)
    .filter(Boolean);

/** Pre-typed WhatsApp enquiry for one painting. */
/** Buy now: the same channel as an enquiry, but the message commits. */
export const buyUrl = (a: Artwork) =>
  whatsappUrl(
    `Hi Manamita! I'd like to buy "${a.title}"${a.size ? ` (${a.size})` : ''} for ${inr(a.price)}. How do we go ahead?
https://artbeatify.com/artworks/${a.slug}/`,
  );

export const enquiryUrl = (a: Artwork) =>
  whatsappUrl(
    `Hi Manamita! I'm interested in "${a.title}"${a.size ? ` (${a.size})` : ''} — ${inr(a.price)}. Is it still available?
https://artbeatify.com/artworks/${a.slug}/`,
  );
