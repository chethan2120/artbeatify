/** Studio contact details. Change the number here and every link follows. */
export const WHATSAPP_NUMBER = '918100516625';

export const EMAIL = 'dattamanamita@gmail.com';

export const INSTAGRAM_HANDLE = '@artbeatify_';
export const INSTAGRAM_URL =
  'https://www.instagram.com/artbeatify_?igsh=NjNybzMydjVtOWZr&igsi=NjNybzMydjVtOWZr';

/** wa.me link with the first message pre-typed for the sender. */
export const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/** Open Graph fields every page shares. Next replaces `openGraph` whole, so pages that set it spread this. */
export const OPEN_GRAPH = { type: 'website', siteName: 'ARTbeatify', locale: 'en_IN' } as const;

/** US dollars, no decimals: $18,000. */
export const usd = (amount: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
