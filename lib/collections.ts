/** The groups collections are sorted into on /collections. */
export const categories = [
  { id: 'original', title: 'Original works' },
  { id: 'commissioned', title: 'Commissioned works' },
  { id: 'book-cover', title: 'Book cover art' },
] as const;

export type CategoryId = (typeof categories)[number]['id'];

export type Collection = {
  id: string;
  category: CategoryId;
  title: string;
  script: string;
  years: string;
  blurb: string;
  statement: string;
  cover: string;
};

export const collections: Collection[] = [
  {
    id: 'originals',
    category: 'original',
    title: 'Original Works',
    script: 'painted from life and memory',
    years: '2025',
    blurb: 'Paintings in oil and acrylic — storms, deities, myth, night skies and quiet light.',
    statement:
      'Original works by Manamita Datta, made in oil and acrylic on canvas. Each painting begins somewhere ordinary — a sky, a photograph, a story read too many times — and is carried until it holds a feeling rather than a scene.',
    cover: '/art/originals/human-conflict-ii.jpg',
  },
  {
    id: 'fanart',
    category: 'original',
    title: 'Fanart Collection',
    script: 'drawn out of love',
    years: '2025',
    blurb: 'Watercolour and mixed-media fanart of characters worth sitting with.',
    statement:
      'Fanart made for the joy of it — portraits and scenes from stories that stayed. Looser and faster than the studio work, and usually finished in one sitting.',
    cover: '/art/fanart/fanart-01.jpg',
  },
  {
    id: 'commissioned',
    category: 'commissioned',
    title: 'Commissioned Works',
    script: 'painted to order',
    years: '2025',
    blurb: 'Portraits, pets, album covers and gifts — painted from someone else’s photograph and story.',
    statement:
      'Work made on commission: a photograph, a memory or a favourite record handed over, and painted back as something to hang. These pieces are not for sale — they already belong to someone — but each one started as a few sentences on WhatsApp, and yours can too.',
    cover: '/art/commissioned/event-of-ghadeer.jpg',
  },
  {
    id: 'book-covers',
    category: 'book-cover',
    title: 'Book Cover Art',
    script: 'painted for the page',
    years: '2025–2026',
    blurb: 'Full wraps and cover illustrations painted for published books.',
    statement:
      'Cover art painted for authors and publishers — full wraps that carry a story from the front board to the back. These pieces already belong on a shelf; enquire if you need a cover of your own.',
    cover: '/art/book-covers/the-world-that-was.jpg',
  },
];

export const byCategory = (category: CategoryId) =>
  collections.filter((c) => c.category === category);

export const collectionById = (id: string) => collections.find((c) => c.id === id);
