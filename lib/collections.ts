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
    cover: '/art/originals/acceptance.jpg',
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
];

export const byCategory = (category: CategoryId) =>
  collections.filter((c) => c.category === category);

export const collectionById = (id: string) => collections.find((c) => c.id === id);
