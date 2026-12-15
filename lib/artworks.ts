import { usd, whatsappUrl } from '@/lib/site';

export type Orientation = 'portrait' | 'landscape' | 'square';

export type Artwork = {
  slug: string;
  title: string;
  collection: string;
  /** Also listed in these collections. One record, so it is not duplicated on All. */
  alsoIn?: string[];
  file: string;
  /** Extra angles/detail shots for the artwork-detail carousel. Cover image (`file`) is always first. */
  gallery?: string[];
  orientation: Orientation;
  /** width / height of the source file, so the card frame matches the painting exactly. */
  ratio: number;
  year: number;
  medium: string;
  size: string;
  status: 'available' | 'reserved' | 'sold' | 'commissioned';
  /** Asking price in USD. Omitted for commissioned work, which isn't for sale. */
  price?: number;
  note: string;
};

const ratios: Record<string, number> = {
  'fanart-01': 0.7081,
  'fanart-02': 0.7081,
  'fanart-03': 1.4147,
  'fanart-04': 0.7081,
  'fanart-05': 0.7081,
  'fanart-06': 0.7981,
  'fanart-07': 0.7887,
  'acceptance': 0.8004,
  'beneath-the-promises': 0.7842,
  'desire-to-sin': 0.8044,
  'one-more-dance': 0.7456,
  'paint': 1.345,
  'human-conflict-i': 0.75,
  'human-conflict-ii': 0.7764,
  'human-conflict-iii': 0.75,
  'human-conflict-iv': 0.7891,
  'migration': 1.2144,
  'phoenixs-tear': 1.3333,
  'shanti-shakti': 0.7864,
  'universe': 0.8311,
  // Commissioned
  'annapurna-base-camp': 1.2833,
  'album-art-trio': 1.6223,
  'kolkata-blue': 0.7848,
  'two-of-us': 1.1667,
  'long-distance': 0.7193,
  'starry-vows': 0.8422,
  'starry-portrait': 0.8081,
  'paw-print-case': 0.7922,
  'good-boy-case': 0.7317,
  'nebula': 0.8544,
  'event-of-ghadeer': 1.483,
  'book-character-illustration': 0.721,
  'portrait-with-cat': 1.3333,
  'album-art-quartet': 0.9457,
  'cover-art': 1.4427,
  'embers-of-imperium': 0.9887,
  'signalis-original-fanart': 0.7425,
  'happily-ever-after': 1.5363,
  'soulmates': 1.4951,
  'sakura-minis': 1,
  'coastal-skies': 1,
  'fish-quartet': 1,
  'seaside-portrait-minis': 1.4541,
};

/* Prices in USD. Fanart and commissioned work are deliberately absent —
   those are enquiry-only. Universe is sold, so it has no price. */
const prices: Record<string, number> = {
  'shanti-shakti': 150,
  'phoenixs-tear': 150,
  'paint': 100,
  'one-more-dance': 150,
  'human-conflict-iv': 390,
};

/** Extra angles/detail shots, keyed by slug — file names `<slug>-2.jpg`, `<slug>-3.jpg`, etc. */
const galleryCounts: Record<string, number> = {
  'acceptance': 1,
  'shanti-shakti': 1,
  'beneath-the-promises': 1,
  'human-conflict-i': 3,
  'human-conflict-ii': 3,
  'human-conflict-iii': 3,
  'human-conflict-iv': 3,
  'portrait-with-cat': 1,
  'signalis-original-fanart': 1,
  'happily-ever-after': 1,
  'soulmates': 1,
  'one-more-dance': 1,
  'paint': 1,
  'phoenixs-tear': 2,
  'cover-art': 1,
  'universe': 1,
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
  gallery: galleryCounts[slug]
    ? Array.from({ length: galleryCounts[slug] }, (_, i) => `/art/${collection}/${slug}-${i + 2}.jpg`)
    : undefined,
  orientation,
  ratio: ratios[slug],
  price: prices[slug],  // undefined for commissioned work
  year,
  medium,
  size,
  status,
  note,
});

export const artworks: Artwork[] = [
  // Originals
  w('originals', 'human-conflict-iv', 'Human Conflict IV: The Future', 'portrait', 2026, 'Oil on canvas', '20 × 16 in', 'available',
    'The fourth painting of the series Human Conflict. We keep moving forward, building faster, smarter, and more automated worlds, but somewhere along the way, we may be losing pieces of what makes us human. Time is a quiet question about the future we are creating, one where progress may leave us surrounded by things we built, yet further away from ourselves. The clock hangs between the world we know and the world that awaits us, asking: how much of our humanity are we willing to leave behind in the name of progress?'),
  w('originals', 'human-conflict-iii', 'Human Conflict III: The Addiction', 'portrait', 2026, 'Oil on canvas', '20 × 16 in', 'sold',
    'The third painting of the series Human Conflict. The painting explores one of the most common psychological conflicts — freedom vs dependence, reality vs illusion — created by addiction. What begins as beauty becomes a burden; what once offered escape slowly becomes the cage. The more beautiful the illusion, the harder it is to see the life it is taking away.'),
  w('originals', 'human-conflict-ii', 'Human Conflict II: THE WAR', 'portrait', 2025, 'Oil on canvas', '20 × 16 in', 'sold',
    'The second painting of the series Human Conflict. The painting explores the human consequences of war, while the powerful victory, beyond the celebration of the victory lies the silent suffering of those who never chose the battle.'),
  w('originals', 'human-conflict-i', 'Human Conflict I: The Apology', 'portrait', 2025, 'Oil on canvas', '20 × 16 in', 'sold',
    'The first painting of the series Human Conflict. Inspired by the lack of accountability — or accountability that comes too late, avoiding consequences for one’s actions just to look superior. But does that really undo the ruin? Or is it expecting forgiveness without making amends when it was necessary.'),
  w('originals', 'one-more-dance', 'One More Dance', 'portrait', 2025, 'Oil on canvas', '16 × 12 in', 'available',
    'A reproduction of Shevaun Williams’ photography, capturing the dynamics and flow of two ballet dancers underwater, on canvas.'),
  w('originals', 'migration', 'Migration', 'landscape', 2025, 'Oil on canvas board', '10 × 12 in', 'sold', ''),
  w('originals', 'acceptance', 'Acceptance', 'portrait', 2025, 'Acrylic on canvas', '12 × 10 in', 'sold',
    'A quiet conversation between light and storm. Acceptance captures the moment we stop resisting what we cannot control. Dark, brooding clouds give way to a single beam of golden light, reminding us that hope does not always erase the darkness — it simply learns to exist within it. This painting reflects the calm that follows surrender, where peace is found not in perfect skies, but in embracing every passing season.'),
  w('originals', 'shanti-shakti', 'Shanti Shakti', 'portrait', 2025, 'Oil on canvas', '18 × 16 in', 'available',
    '“शान्तिशक्ति” represents the harmony of calmness and divine strength. The golden luminous face, serene gaze, and heritage-inspired detailing symbolize sacred energy, inner authority, and the philosophy that true power often resides in quiet composure and grace. This artwork of Durga is created with reference from a real photograph while preserving a traditional, ancient murti-style interpretation — the original facial structure and expression remain as a base reference, artistically transformed toward a spiritual, timeless aesthetic rather than a realistic portrait.'),
  w('originals', 'phoenixs-tear', 'Phoenix’s Tear', 'landscape', 2025, 'Acrylic on canvas', '16 × 12 in', 'available',
    'Phoenix’s Tear portrays the sacred moment inspired by Harry Potter, where the loyal phoenix sheds a tear to heal Harry — a tear born not of sorrow, but of faith and unwavering love. The painting reflects how love and faith are often intertwined with tears, both in myth and in human relationships, where vulnerability becomes strength and healing begins the moment trust is deep enough to let emotions flow.'),
  w('originals', 'beneath-the-promises', 'Beneath the Promises', 'portrait', 2025, 'Oil on canvas board', '20 × 18 in', 'sold',
    'Beneath the Promises explores the hidden cost of so-called development. Towering industries and dark, smoke-filled skies represent rapid industrial growth and its impact on nature. Beneath them lies a fiery landscape, symbolizing deforestation, pollution, and the displacement of tribal communities from their ancestral lands. The hanging figure represents ordinary people who hold on to promises of progress without realizing they are becoming its victims. The contrast between the grey industrial world and the burning red below questions the true price of development.'),
  w('originals', 'desire-to-sin', 'Desire to Sin', 'portrait', 2025, 'Oil on canvas', '20 × 24 in', 'sold',
    'Desire to Sin is about how temptation can become so powerful that it pulls us away from what is pure. The fire above represents desire, beautiful enough to attract us, yet strong enough to draw souls away from heaven and toward hell, as if defying the very gravity of grace. As the clouds begin to break apart, the figures surrender to its pull, while a faint rainbow quietly reminds us that hope is never completely lost, even in our weakest moments.'),
  w('originals', 'universe', 'Universe', 'portrait', 2025, 'Oil on canvas', '12 × 10 in', 'sold', ''),
  w('originals', 'paint', 'Paint', 'landscape', 2025, 'Acrylic on canvas', '16 × 12 in', 'available',
    'Paint represents the exhaustion of a grey, monotonous life filled with routine and hustle. Inspired by The Starry Night by Vincent van Gogh, the blue streak breaking the darkness symbolizes the choice to bring colour, emotion, and life back into one’s own world. It reflects the idea that even when life feels colourless, it is in my hands to add colour to it. I chose to paint my own sky and bring life back into it.'),

  // Fanart
  w('fanart', 'fanart-01', 'Fanart I', 'portrait', 2025, '', '', 'available', ''),
  w('fanart', 'fanart-02', 'Fanart II', 'portrait', 2025, '', '', 'available', ''),
  w('fanart', 'fanart-03', 'Fanart III', 'landscape', 2025, '', '', 'available', ''),
  w('fanart', 'fanart-04', 'Fanart IV', 'portrait', 2025, '', '', 'available', ''),
  w('fanart', 'fanart-05', 'Fanart V', 'portrait', 2025, '', '', 'available', ''),
  w('fanart', 'fanart-06', 'Fanart VI', 'portrait', 2025, '', '', 'available', ''),
  w('fanart', 'fanart-07', 'Fanart VII', 'portrait', 2025, '', '', 'available', ''),

  // Commissioned — painted to order, not for sale
  {
    ...w('commissioned', 'signalis-original-fanart', 'Signalis Original Fanart', 'portrait', 2026, '', '', 'commissioned',
      'Signalis original fanart — a figure in black and red reaching toward a white-haired form in red light. Painted on commission, and listed with the fanart as well.'),
    alsoIn: ['fanart'],
  },
  w('commissioned', 'happily-ever-after', 'Happily Ever After', 'landscape', 2026, '', '', 'commissioned',
    'A wedding photograph painted as a kiss on a green hillside, the bride’s gown filling the foreground. Commissioned as a gift.'),
  w('commissioned', 'soulmates', 'Soulmates', 'landscape', 2026, '', '', 'commissioned',
    'Two hands reaching across a night sky, fingertips joined by constellation lines. Commissioned as a painting of two people finding each other.'),
  w('cover-arts', 'cover-art', 'The World That Was', 'landscape', 2026, 'Acrylic on canvas', '', 'commissioned',
    'Cover painting for Jay Pelchen’s Chronomad One novel, The World That Was — a figure in a gold wheat field under a green aurora, a lone tree to the left and a stone tower at the right edge.'),
  {
    ...w('cover-arts', 'embers-of-imperium', 'Embers of Imperium', 'square', 2026, '', '', 'commissioned',
      'Album cover art for Hemiboreal — a field of fire and falling embers, with a lone figure in the burn.'),
    file: '/art/cover-arts/embers-of-imperium-2.jpg',
    gallery: ['/art/cover-arts/embers-of-imperium.jpg'],
  },
  w('commissioned', 'album-art-quartet', 'Album Art Quartet', 'portrait', 2026, 'Acrylic on canvas', '', 'commissioned',
    'Four hand-painted album covers — Insomnium and Be’lakor — commissioned as a set for a music collector’s wall.'),
  w('commissioned', 'portrait-with-cat', 'Portrait with Cat', 'landscape', 2026, 'Acrylic on canvas', '', 'commissioned',
    'A commissioned portrait of a man and his black cat, painted as a gift — warm window light, loose pastel brushwork.'),
  w('commissioned', 'book-character-illustration', 'Book Character Illustration', 'portrait', 2025, '', '', 'commissioned',
    'A commissioned book character illustration.'),
  w('commissioned', 'event-of-ghadeer', 'Event of Ghadeer', 'landscape', 2025, 'Oil and acrylic on canvas', '3 × 2 ft', 'commissioned',
    'Commissioned retelling of the Event of Ghadeer — two figures on a ridge at sunset, one hand raised into the light, the other held. Painted large in oil and acrylic so the wind in the cloth reads from across a room.'),
  w('commissioned', 'annapurna-base-camp', 'Namaste, Annapurna', 'landscape', 2025, 'Acrylic on canvas', '', 'commissioned',
    'A trek finished and painted: two friends at Annapurna Base Camp, prayer flags snapping beside the summit board. Commissioned from the couple’s own photograph.'),
  w('commissioned', 'album-art-trio', 'Album Art Trio', 'landscape', 2025, 'Acrylic on canvas', '', 'commissioned',
    'Three hand-painted album covers — Bullet For My Valentine, Alter Bridge and Metallica — commissioned as a set for a music collector’s wall.'),
  w('commissioned', 'nebula', 'Nebula', 'portrait', 2025, 'Oil on canvas', '', 'commissioned',
    'A commissioned nebula in oil — dust, gas and starlight built up in glazes until the canvas holds its own light.'),
  w('commissioned', 'kolkata-blue', 'Kolkata Blue', 'portrait', 2025, 'Acrylic on canvas', '', 'commissioned',
    'A portrait built into the city it belongs to: Howrah Bridge, the river, lotuses and a torn seam of yellow. Commissioned as a gift.'),
  w('commissioned', 'two-of-us', 'Two of Us', 'landscape', 2025, 'Acrylic on canvas', '', 'commissioned',
    'A miniature double portrait on a hand-sized canvas, delivered on its own easel — commissioned as an anniversary gift.'),
  w('commissioned', 'long-distance', 'Long Distance', 'portrait', 2025, 'Acrylic on canvas', '', 'commissioned',
    'A long-distance relationship painted as a phone screen: taped polaroids, saved messages and two map pins over a Starry Night sky. Commissioned as a gift.'),
  w('commissioned', 'starry-vows', 'Starry Vows', 'portrait', 2025, 'Acrylic on canvas', '', 'commissioned',
    'A wedding photograph repainted into Van Gogh’s night sky — commissioned as a first-anniversary gift.'),
  w('commissioned', 'starry-portrait', 'Starry Portrait', 'portrait', 2025, 'Acrylic on canvas', '', 'commissioned',
    'A single figure sat still against the swirl of a Starry Night ground. Commissioned from a candid photograph.'),
  w('commissioned', 'paw-print-case', 'Paw Print', 'portrait', 2025, 'Acrylic', '', 'commissioned',
    'Custom phone case illustration — a shih tzu painted over a sunburst of pink, yellow and pressed paw prints.'),
  w('commissioned', 'good-boy-case', 'Good Boy', 'portrait', 2025, 'Acrylic', '', 'commissioned',
    'Custom phone case illustration — a dog framed inside a polaroid, orange ground scattered with bones.'),
  w('commissioned', 'sakura-minis', 'Sakura Minis', 'square', 2025, 'Acrylic on canvas', '4 × 4 in each, set of 4', 'commissioned',
    'A set of four mini canvases — cherry blossom branches, Mount Fuji at dusk, a wildflower meadow and a mountain lake at sunrise.'),
  w('commissioned', 'coastal-skies', 'Coastal Skies', 'square', 2025, 'Acrylic on canvas', '4 × 4 in each, set of 4', 'commissioned',
    'A set of four mini canvases painted from the sky down — swans at dawn, storm-lit clouds over a field, a marsh at sunset and gulls on the shore.'),
  w('commissioned', 'fish-quartet', 'Fish Quartet', 'square', 2025, 'Acrylic on canvas', '4 × 4 in each, set of 4', 'commissioned',
    'A set of four mini canvases — bright, patterned fish in folk-art colour, each one its own little creature.'),
  w('commissioned', 'seaside-portrait-minis', 'Seaside Portrait & Minis', 'landscape', 2025, 'Acrylic on canvas', '', 'commissioned',
    'A couple painted against a sweeping sea, framed by four mini canvases of the places they love — a flowered Italian lane, a Florence basilica, a turquoise shoreline and the Eiffel Tower at dusk.'),
];

export const bySlug = (slug: string) => artworks.find((a) => a.slug === slug);
export const byCollection = (id: string) =>
  artworks.filter((a) => a.collection === id || a.alsoIn?.includes(id));
export const featured = () =>
  [
    'human-conflict-iv',
    'human-conflict-iii',
    'human-conflict-ii',
    'human-conflict-i',
    'desire-to-sin',
    'acceptance',
    'beneath-the-promises',
    'one-more-dance',
  ]
    .map((s) => bySlug(s)!)
    .filter(Boolean);

/** Buy now: the same channel as an enquiry, but the message commits. */
export const buyUrl = (a: Artwork) =>
  whatsappUrl(
    `Hi Manamita! I'd like to buy "${a.title}"${a.size ? ` (${a.size})` : ''} for ${usd(a.price!)}. How do we go ahead?
https://artbeatify.com/artworks/${a.slug}/`,
  );

/** Pre-typed WhatsApp enquiry for one painting. Work that is gone asks for something like it. */
export const enquiryUrl = (a: Artwork) =>
  whatsappUrl(
    `Hi Manamita! I'm interested in ${a.status === 'available' ? '' : 'something similar to '}"${a.title}"${a.size ? ` (${a.size})` : ''}${a.price ? ` — ${usd(a.price)}` : ''}. ${a.status === 'available' ? 'Is it still available?' : 'Could you paint one for me?'}
https://artbeatify.com/artworks/${a.slug}/`,
  );
