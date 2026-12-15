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
      'I’d highly recommend Manamita for your painting needs! We hired her to paint one of our wedding photos as an anniversary gift and she did even better than expected! She was very communicative through the whole process, even reaching out when our package was delayed!',
    name: 'Sravya',
    place: 'Hyderabad',
  },
  {
    quote:
      'I absolutely love how the paintings have turned out! I’m so happy I decided to get these four album covers commissioned. The attention to detail, colours and textures are fantastic, and they look amazing together on my wall. It’s really special having the artwork of some of my favourite albums brought to life like this. Thank you so much!',
    name: 'Siddhant',
    place: 'Bangalore',
    artworkSlug: 'album-art-quartet',
    photo: '/collectors/siddhant-album-art-quartet.jpg',
  },
  {
    quote:
      'The painting came out absolutely beautiful. I love the colors and the brush strokes and all the attention to detail. It is way better than what I had in mind. And my partner loved it a lot. Thank you so so much. You are truly talented <3',
    name: 'Aditi',
    place: 'Hyderabad',
    artworkSlug: 'portrait-with-cat',
    photo: '/collectors/e5f0722b-9f76-4737-9b73-018b78176028.jpg',
  },
  {
    quote:
      'Thank you so so so much for helping me out with this. I don’t even know how to explain to you how special this is to me. I started crying so hard when I was opening this. It’s so beautiful and everything I’d imagined. I’m really really glad I approached you with this. You’re seriously very very talented it quite literally moved me to tears. And thank you so much for the lovely note, it made me want to just give you a big hug. Thank you so so much again.',
    name: 'Sanghamita',
    place: 'Coimbatore',
    photo: '/collectors/a8eb1ad4-362d-4e22-9e97-7d32ca437e97.jpg',
  },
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
  {
    quote:
      'I am so thankful to this super talented girl for turning my vision and inspiration into something so beautiful and so real on a blank canvas, before choosing her I selected few pages but i just couldn’t connect to their art, then i came across her page and it just took 2 paintings of her to convince me that i need to give this project to her, and Alhamdullilah i was so right. She asked the backdrop story of the painting to create something soulful and that’s what i loved the most about her. This project was done on such a short notice and was delivered so safely to the one it was gifted to. She is amazing in her creativity, my heart skipped a beat when i first saw the complete outcome.',
    name: 'Zara Khan',
    place: 'Kolkata',
    photo: '/collectors/0edf4fd8-618e-4ba7-afad-c0df56a92c5d.jpg',
  },
  {
    quote:
      'Manamita!!!!!!!! They arrived today!!!! Pictures did not do ANY of these paintings justice, not even by half, these are completely breathtaking! And they already looked so lovely in the photos as well! They’re so arresting, how you managed to pack so much detail and feeling into such small a canvas is beyond me. They’re so very evocative, you’ve poured into these pieces the same feelings that my reference pictures elicited in me. Just absolutely beautiful work',
    name: 'Alia',
    place: 'Bangalore',
  },
];
