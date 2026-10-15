'use client';

import { cleanName, cleanPhone, useEnquiry } from '@/lib/useEnquiry';

const sizes = [
  'Not sure yet — help me choose',
  'Small (up to 18 × 18 in)',
  'Medium (around 24 × 36 in)',
  'Large (40 in and above)',
];

const mediums = ['No preference', 'Oil on canvas', 'Acrylic on canvas', 'Mixed media'];

export default function CommissionForm() {
  const { state, error, submit } = useEnquiry('commission');

  if (state === 'done') {
    return (
      <div className="form-done" role="status">
        <h3>
          Thank you for sharing <span className="script">your idea.</span>
        </h3>
        <p>
          Manamita will contact you personally to discuss the artwork, timeline and possibilities.
          Replies usually take two or three days.
        </p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="hp" aria-hidden="true">
        <label htmlFor="c-company">Company</label>
        <input id="c-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="c-name">Your name</label>
          <input
            id="c-name"
            name="name"
            autoComplete="name"
            required
            onInput={(e) => (e.currentTarget.value = cleanName(e.currentTarget.value))}
          />
        </div>
        <div className="field">
          <label htmlFor="c-email">Email</label>
          <input id="c-email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>

      <div className="field">
        <label htmlFor="c-whatsapp">WhatsApp number</label>
        <input
          id="c-whatsapp"
          name="whatsapp"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          onInput={(e) => (e.currentTarget.value = cleanPhone(e.currentTarget.value))}
        />
        <span className="hint">Optional. 10 digits, numbers only.</span>
      </div>

      <div className="field">
        <label htmlFor="c-description">What would you like painted?</label>
        <textarea
          id="c-description"
          name="description"
          required
          placeholder="A few sentences is plenty — a place, a memory, a mood, a room it will live in."
        />
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="c-size">Preferred size</label>
          <select id="c-size" name="size" defaultValue={sizes[0]}>
            {sizes.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="c-medium">Preferred medium</label>
          <select id="c-medium" name="medium" defaultValue={mediums[0]}>
            {mediums.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="c-deadline">Approximate deadline</label>
        <input id="c-deadline" name="deadline" type="text" placeholder="e.g. before Durga Puja, or no rush" />
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div>
        <button className="btn" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Send my idea'}
        </button>
      </div>
    </form>
  );
}
