/** Studio contact details. Change the number here and every link follows. */
// TODO: replace with Manamita's real WhatsApp number (country code, no +, no spaces).
export const WHATSAPP_NUMBER = '910000000000';

export const EMAIL = 'hello@artbeatify.com';

/** wa.me link with the first message pre-typed for the sender. */
export const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/** Indian rupees, no decimals: ₹18,000. */
export const inr = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
