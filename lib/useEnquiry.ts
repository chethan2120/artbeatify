'use client';

import { useState } from 'react';

type Kind = 'commission' | 'contact' | 'newsletter';

const required: Record<Kind, string[]> = {
  commission: ['name', 'email', 'description'],
  contact: ['name', 'email', 'message'],
  newsletter: ['email'],
};

const isEmail = (v: unknown) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

/** Strip digits from a name; keep letters, spaces, apostrophes and hyphens. */
export const cleanName = (v: string) => v.replace(/[^\p{L}\s'-]/gu, '');

/** Digits only, first 10 kept. */
export const cleanPhone = (v: string) => v.replace(/\D/g, '').slice(0, 10);

/** Shared submit handling for the commission, contact and newsletter forms. */
export function useEnquiry(kind: Kind) {
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;

    if (data.company) return; // honeypot: only bots fill this
    const missing = required[kind].filter((f) => !String(data[f] ?? '').trim());
    if (missing.length) return setError(`Add your ${missing.join(', ')} so Manamita can reply.`);
    if (!isEmail(data.email)) return setError('Check the email address.');
    if (data.whatsapp && data.whatsapp.length !== 10)
      return setError('WhatsApp number needs to be 10 digits.');

    setState('sending');
    setError('');
    try {
      const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT;
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ kind, ...data }),
        });
        if (!response.ok) throw new Error('That did not go through.');
      }
      setState('done');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'That did not go through.');
      setState('idle');
    }
  }

  return { state, error, submit };
}
