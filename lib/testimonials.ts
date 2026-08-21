export type Testimonial = {
  quote: string;
  name: string;
  place: string;
  artworkSlug?: string;
  /** Collector photo — the painting in its new home. */
  photo?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'Honestly obsessed with how this turned out — you did such an amazing job and captured us so beautifully. It looks even better than I imagined and I’m so, so happy with it!! Thank youuuu :)',
    name: 'Dhimahi',
    place: 'Pune',
    photo: '/collectors/5148824d-bfa1-416a-8959-8f0e4c3f92fd.jpg',
  },
  {
    quote:
      'I ordered a portrait of me and my friend. I wanted a cool pose and Annapurna Base Camp background. It’s very pretty and came out like I want.',
    name: 'Pruthvi',
    place: 'Hyderabad',
    artworkSlug: 'annapurna-base-camp',
    photo: '/collectors/1c9f6fcc-d0c4-4ff7-b16d-20c554cf35c4.jpg',
  },
  {
    quote:
      'I am so happy with my purchase of Beneath the Promises. I was immediately drawn to the piece by its thought-provoking nature and use of color. Being from Ohio I was worried about its travel to me from so far, but it was packaged very well and carefully. I will cherish this for years to come.',
    name: 'Dawn',
    place: 'Ohio',
    artworkSlug: 'beneath-the-promises',
    photo: '/collectors/7c000a93-9e31-4574-9e70-91871a54a0d8.jpg',
  },
  {
    quote:
      'I received the fanart prints from Manamita! The prints are extremely beautiful! I love them so, so much!',
    name: 'Bhoomi',
    place: 'Mumbai',
    photo: '/collectors/3186ee9f-cded-4350-ae9e-c85143b399cb.jpg',
  },
];
