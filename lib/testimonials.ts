export type Testimonial = {
  quote: string;
  name: string;
  place: string;
  artworkSlug?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'It hangs where the afternoon light lands, and it changes twice a day. My daughter checks on it the way you check on a plant.',
    name: 'Ananya Sen',
    place: 'Bengaluru',
    artworkSlug: 'the-red-chair-at-four',
  },
  {
    quote:
      'I asked for something that felt like my grandmother’s courtyard without being a picture of it. Manamita sent three sketches and understood on the first one.',
    name: 'Rohit Mehra',
    place: 'Pune',
    artworkSlug: 'courtyard-before-rain',
  },
  {
    quote:
      'We bought it as an anniversary gift for each other and then argued for a month about which room deserved it. The hallway won.',
    name: 'Priya & Daniel Roy',
    place: 'London',
    artworkSlug: 'evening-ghat',
  },
  {
    quote:
      'It is the only thing in the flat that visitors stop walking for. Every single one asks who painted it.',
    name: 'Meera Iyer',
    place: 'Mumbai',
    artworkSlug: 'quiet-strength',
  },
  {
    quote:
      'Packed better than anything I have ever received, and she wrote by hand explaining what the painting was about. That letter is framed too.',
    name: 'Sudeshna Bose',
    place: 'Kolkata',
    artworkSlug: 'lotus-after-rain',
  },
  {
    quote:
      'I work nights. This one understands that. It is the first thing I see at 3am and it does not shout at me.',
    name: 'Arjun Kapadia',
    place: 'Dubai',
    artworkSlug: 'city-after-two',
  },
];
