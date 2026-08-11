export type Orientation = 'portrait' | 'landscape' | 'square';

export type Artwork = {
  slug: string;
  title: string;
  collection: string;
  file: string;
  orientation: Orientation;
  year: number;
  medium: string;
  size: string;
  status: 'available' | 'reserved' | 'sold';
  note: string;
};

const w = (
  collection: string,
  file: string,
  title: string,
  orientation: Orientation,
  year: number,
  medium: string,
  size: string,
  status: Artwork['status'],
  note: string,
): Artwork => ({
  slug: file.replace(/^\d+-/, ''),
  title,
  collection,
  file: `/art/${collection}/${file}.webp`,
  orientation,
  year,
  medium,
  size,
  status,
  note,
});

export const artworks: Artwork[] = [
  // Monsoon Reveries
  w('monsoon-reveries', '01-rain-returning-home', 'Rain, Returning Home', 'landscape', 2024, 'Oil on canvas', '36 × 24 in', 'available', 'The road home after the first heavy rain, when the light comes back before the water goes down.'),
  w('monsoon-reveries', '02-courtyard-before-rain', 'Courtyard Before Rain', 'portrait', 2024, 'Acrylic on canvas', '24 × 36 in', 'available', 'That held breath in an old courtyard when the sky has already decided and nobody has moved yet.'),
  w('monsoon-reveries', '03-river-holds-the-sky', 'The River Holds the Sky', 'square', 2023, 'Oil on canvas', '30 × 30 in', 'sold', 'Painted from a week of watching monsoon cloud fall into the water and stay there.'),
  w('monsoon-reveries', '04-the-red-umbrella', 'The Red Umbrella', 'portrait', 2024, 'Oil on canvas', '20 × 30 in', 'available', 'One vermilion note in a grey afternoon. It began as a memory of waiting for someone by the lake.'),
  w('monsoon-reveries', '05-after-the-first-thunder', 'After the First Thunder', 'landscape', 2023, 'Mixed media on canvas', '40 × 26 in', 'available', 'Rice fields under a breaking sky, the moment the fields turn brighter than the clouds.'),
  w('monsoon-reveries', '06-monsoon-window', 'Monsoon Window', 'portrait', 2025, 'Oil on canvas', '18 × 28 in', 'available', 'A rain-streaked window, a hibiscus, a clay cup. Small evidence that the day continued.'),

  // Bengal Light
  w('bengal-light', '01-dawn-on-the-hooghly', 'Dawn on the Hooghly', 'landscape', 2024, 'Oil on canvas', '42 × 26 in', 'available', 'The river reads gold for about eleven minutes. This is the eighth.'),
  w('bengal-light', '02-tram-at-golden-hour', 'Tram at Golden Hour', 'portrait', 2023, 'Acrylic on canvas', '22 × 34 in', 'reserved', 'The old tram carries the city’s slowest light. I painted it moving anyway.'),
  w('bengal-light', '03-vermilion-rhythm', 'Vermilion Rhythm', 'square', 2025, 'Mixed media on canvas', '30 × 30 in', 'available', 'Festival colour with the figures taken out, so only the rhythm is left.'),
  w('bengal-light', '04-rooftops-of-shobhabazar', 'Rooftops of Shobhabazar', 'landscape', 2023, 'Oil on canvas', '38 × 24 in', 'available', 'Weathered terraces, drying saris, pigeons deciding all at once.'),
  w('bengal-light', '05-evening-ghat', 'Evening Ghat', 'portrait', 2024, 'Oil on canvas', '24 × 36 in', 'sold', 'Lamps set on the water at dusk. Painted mostly in the dark, from what I remembered of the dark.'),
  w('bengal-light', '06-light-through-shutters', 'Light Through Shutters', 'portrait', 2025, 'Acrylic on canvas', '20 × 30 in', 'available', 'Green shutters, red oxide floor, and the long afternoon that belongs to no one.'),

  // Botanical Pulse
  w('botanical-pulse', '01-hibiscus-morning', 'Hibiscus Morning', 'portrait', 2024, 'Oil on canvas', '24 × 36 in', 'available', 'Painted close enough that the flower stops being a flower and becomes weather.'),
  w('botanical-pulse', '02-banana-leaf-chorus', 'Banana Leaf Chorus', 'landscape', 2023, 'Acrylic on canvas', '40 × 26 in', 'available', 'Leaves overlapping until they keep time together.'),
  w('botanical-pulse', '03-lotus-after-rain', 'Lotus After Rain', 'square', 2024, 'Oil on canvas', '28 × 28 in', 'sold', 'Pale lotus on dark water, painted for the stillness immediately after noise.'),
  w('botanical-pulse', '04-wild-turmeric', 'Wild Turmeric', 'portrait', 2025, 'Mixed media on canvas', '18 × 28 in', 'available', 'From my grandmother’s garden, where the useful plants were also the beautiful ones.'),
  w('botanical-pulse', '05-garden-in-vermilion', 'Garden in Vermilion', 'landscape', 2024, 'Oil on canvas', '36 × 24 in', 'available', 'A garden remembered too warmly, which is the only way I remember gardens.'),
  w('botanical-pulse', '06-green-breath', 'Green Breath', 'square', 2025, 'Acrylic on canvas', '30 × 30 in', 'available', 'Leaf forms opening toward light. The most abstract thing I have let myself keep.'),

  // Women & Inner Worlds
  w('women-and-inner-worlds', '01-woman-with-marigolds', 'Woman with Marigolds', 'portrait', 2024, 'Oil on canvas', '24 × 36 in', 'reserved', 'She is composed, and she is holding the flowers slightly too carefully.'),
  w('women-and-inner-worlds', '02-reading-by-the-window', 'Reading by the Window', 'portrait', 2023, 'Oil on canvas', '22 × 32 in', 'available', 'An hour that belongs entirely to the person inside it.'),
  w('women-and-inner-worlds', '03-quiet-strength', 'Quiet Strength', 'square', 2024, 'Acrylic on canvas', '30 × 30 in', 'sold', 'Layered earth tones over a face that refuses to explain itself.'),
  w('women-and-inner-worlds', '04-sari-in-the-wind', 'Sari in the Wind', 'landscape', 2025, 'Oil on canvas', '38 × 24 in', 'available', 'Painted from behind, because the sky was doing the talking.'),
  w('women-and-inner-worlds', '05-blue-hour-selfhood', 'Blue Hour, Selfhood', 'portrait', 2024, 'Oil on canvas', '20 × 30 in', 'available', 'A profile coming out of indigo. Half the painting is what she has not said.'),
  w('women-and-inner-worlds', '06-in-her-own-light', 'In Her Own Light', 'square', 2025, 'Mixed media on canvas', '28 × 28 in', 'available', 'Warm, seated, unbothered. The last painting of this group and the reason for it.'),

  // Indigo Nocturnes
  w('indigo-nocturnes', '01-moon-over-the-banyan', 'Moon Over the Banyan', 'landscape', 2023, 'Oil on canvas', '40 × 26 in', 'available', 'The banyan keeps the village’s secrets. The moon keeps checking.'),
  w('indigo-nocturnes', '02-midnight-river', 'Midnight River', 'square', 2024, 'Oil on canvas', '30 × 30 in', 'available', 'Near-abstract. One silver line, and everything else agreeing to be dark.'),
  w('indigo-nocturnes', '03-city-after-two', 'City After Two', 'portrait', 2024, 'Acrylic on canvas', '22 × 34 in', 'sold', 'Rain-wet street, no people. Kolkata at the hour it stops performing.'),
  w('indigo-nocturnes', '04-night-jasmine', 'Night Jasmine', 'portrait', 2025, 'Oil on canvas', '18 × 28 in', 'available', 'Shiuli opens after dark and is gone by morning. I paint it to argue with that.'),
  w('indigo-nocturnes', '05-indigo-threshold', 'Indigo Threshold', 'square', 2025, 'Mixed media on canvas', '28 × 28 in', 'available', 'Doorway forms leaning toward amber. Made during a year of leaving places.'),
  w('indigo-nocturnes', '06-fireflies-in-the-fields', 'Fireflies in the Fields', 'landscape', 2023, 'Oil on canvas', '36 × 24 in', 'available', 'Blue hour in the countryside, when the fields start answering the sky.'),

  // Small Joys and Still Lifes
  w('small-joys', '01-tea-and-guava', 'Tea and Guava', 'square', 2024, 'Oil on board', '16 × 16 in', 'available', 'Four o’clock. Nothing happened, and I wanted to keep it.'),
  w('small-joys', '02-blue-vase-and-shiuli', 'Blue Vase and Shiuli', 'portrait', 2024, 'Oil on canvas', '16 × 24 in', 'available', 'Cobalt against white and orange, the palette autumn hands over for free.'),
  w('small-joys', '03-mango-season', 'Mango Season', 'landscape', 2025, 'Acrylic on canvas', '30 × 20 in', 'available', 'Painted fast, before the subject was eaten.'),
  w('small-joys', '04-the-red-chair-at-four', 'The Red Chair at Four', 'portrait', 2023, 'Oil on canvas', '18 × 26 in', 'sold', 'A worn chair and leaf shadows. It has held more conversations than I have.'),
  w('small-joys', '05-brass-bowl-with-pomegranates', 'Brass Bowl with Pomegranates', 'square', 2024, 'Oil on board', '18 × 18 in', 'available', 'Brass, indigo cloth, and fruit that is mostly an excuse for red.'),
  w('small-joys', '06-studio-table', 'Studio Table', 'landscape', 2025, 'Mixed media on canvas', '32 × 20 in', 'available', 'Brushes, pigment, unfinished studies, gathered leaves. A self-portrait without me in it.'),
];

export const bySlug = (slug: string) => artworks.find((a) => a.slug === slug);
export const byCollection = (id: string) => artworks.filter((a) => a.collection === id);
export const featured = () =>
  [
    'the-red-umbrella',
    'dawn-on-the-hooghly',
    'in-her-own-light',
    'night-jasmine',
    'banana-leaf-chorus',
    'tea-and-guava',
  ].map((s) => bySlug(s)!).filter(Boolean);
