'use client';

import { useState } from 'react';

/** Shared submit handling for the commission, contact and newsletter forms. */
export function useEnquiry(kind: 'commission' | 'contact' | 'newsletter') {
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setState('sending');
    setError('');
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, ...data }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'That did not go through.');
      setState('done');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'That did not go through.');
      setState('idle');
    }
  }

  return { state, error, submit };
}
