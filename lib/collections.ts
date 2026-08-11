export type Collection = {
  id: string;
  title: string;
  script: string;
  years: string;
  blurb: string;
  statement: string;
  cover: string;
};

export const collections: Collection[] = [
  {
    id: 'monsoon-reveries',
    title: 'Monsoon Reveries',
    script: 'the rain years',
    years: '2023 — 2025',
    blurb: 'Six paintings about the weeks when Bengal stops arguing with the sky.',
    statement:
      'The monsoon is the only season that rearranges a whole city’s mood in an afternoon. These works were made across three rainy seasons, mostly from memory rather than from life, because rain refuses to sit still. What stayed with me was never the storm itself but the pause on either side of it: the courtyard before, the road after.',
    cover: '/art/monsoon-reveries/01-rain-returning-home.webp',
  },
  {
    id: 'bengal-light',
    title: 'Bengal Light',
    script: 'a city at golden hour',
    years: '2023 — 2025',
    blurb: 'Kolkata’s particular light, on rivers, trams, terraces and old floors.',
    statement:
      'Light here is warm, dusty and short-lived. It arrives on the Hooghly, crosses the trams, and by the time it reaches a red oxide floor through green shutters it has changed character completely. This collection follows that single hour through the city, one painting at a time.',
    cover: '/art/bengal-light/01-dawn-on-the-hooghly.webp',
  },
  {
    id: 'botanical-pulse',
    title: 'Botanical Pulse',
    script: 'plants, up close',
    years: '2023 — 2025',
    blurb: 'Hibiscus, lotus, turmeric and banana leaf, painted near enough to feel their rhythm.',
    statement:
      'I grew up among plants that were useful before they were beautiful. Painted close, they lose their botany and become movement: a leaf keeping time, a flower behaving like weather. This is the loosest, greenest work I make.',
    cover: '/art/botanical-pulse/02-banana-leaf-chorus.webp',
  },
  {
    id: 'women-and-inner-worlds',
    title: 'Women & Inner Worlds',
    script: 'interior weather',
    years: '2023 — 2025',
    blurb: 'Figures at rest, holding something they have not said out loud.',
    statement:
      'These are invented women, not portraits of anyone. Each one is painted at the moment just before or just after speech. I am interested in composure as a surface, and in what sits under it — which is usually where the colour goes.',
    cover: '/art/women-and-inner-worlds/06-in-her-own-light.webp',
  },
  {
    id: 'indigo-nocturnes',
    title: 'Indigo Nocturnes',
    script: 'after dark',
    years: '2023 — 2025',
    blurb: 'Night paintings — a river, a banyan, a wet street, a flower that only opens after dark.',
    statement:
      'Night is the easiest time to be honest. These paintings hold almost no light on purpose, so the little that survives has to do all the work: one silver line on a river, one amber doorway, one jasmine in blue-black space.',
    cover: '/art/indigo-nocturnes/01-moon-over-the-banyan.webp',
  },
  {
    id: 'small-joys',
    title: 'Small Joys & Still Lifes',
    script: 'ordinary afternoons',
    years: '2023 — 2025',
    blurb: 'Tea, mangoes, a worn red chair, the studio table at the end of a working day.',
    statement:
      'Small paintings of days on which nothing happened. They are quick, warm and made at actual size, and they are the ones collectors most often tell me they live with rather than look at.',
    cover: '/art/small-joys/06-studio-table.webp',
  },
];

export const collectionById = (id: string) => collections.find((c) => c.id === id);
