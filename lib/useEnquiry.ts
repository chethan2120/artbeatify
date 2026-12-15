'use client';

import { useState } from 'react';
import { EMAIL, whatsappUrl } from '@/lib/site';

type Kind = 'commission' | 'contact' | 'newsletter';

const required: Record<Kind, string[]> = {
  commission: ['name', 'email', 'description'],
  contact: ['name', 'email', 'message'],
  newsletter: ['email'],
};

const isEmail = (v: unknown) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

/** Strip digits from a name; keep letters, vowel signs (\p{M} — Bengali, Hindi), spaces, apostrophes, dots and hyphens. */
export const cleanName = (v: string) => v.replace(/[^\p{L}\p{M}\s'’.-]/gu, '');

/** Digits only, first 10 kept. A leading +91 or 0 is dropped, not counted as part of the number. */
export const cleanPhone = (v: string) => {
  const digits = v.replace(/\D/g, '');
  return (digits.length > 10 ? digits.replace(/^(?:(?:00)?91|0)/, '') : digits).slice(0, 10);
};

/** Structured WhatsApp message so Manamita gets every field, not a wall of text. */
function buildWhatsAppMessage(kind: Kind, data: Record<string, string>): string {
  const lines: string[] = [];
  if (kind === 'commission') {
    lines.push('New commission enquiry — ARTbeatify', '');
    lines.push(`Name: ${data.name}`);
    lines.push(`Email: ${data.email}`);
    if (data.whatsapp) lines.push(`WhatsApp: ${data.whatsapp}`);
    if (data.size) lines.push(`Preferred size: ${data.size}`);
    if (data.medium) lines.push(`Preferred medium: ${data.medium}`);
    if (data.deadline) lines.push(`Deadline: ${data.deadline}`);
    lines.push('', "What they'd like painted:", data.description);
  } else {
    lines.push('New message — ARTbeatify', '');
    lines.push(`Name: ${data.name}`);
    lines.push(`Email: ${data.email}`);
    lines.push('', 'Message:', data.message);
  }
  return lines.join('\n');
}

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

    // Open synchronously (before any await) so browsers don't treat it as a popup.
    if (kind === 'newsletter') {
      const subject = encodeURIComponent('New newsletter signup — ARTbeatify');
      const body = encodeURIComponent(`Please add this address to the mailing list:\n${data.email}`);
      window.open(`mailto:${EMAIL}?subject=${subject}&body=${body}`, '_blank', 'noopener,noreferrer');
    } else {
      window.open(whatsappUrl(buildWhatsAppMessage(kind, data)), '_blank', 'noopener,noreferrer');
    }

    try {
      const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT;
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ kind, ...data }),
        });
        if (!response.ok) throw new Error(`Enquiry endpoint answered ${response.status}`);
      }
      setState('done');
    } catch {
      setError('That did not go through.');
      setState('idle');
    }
  }

  return { state, error, submit };
}
