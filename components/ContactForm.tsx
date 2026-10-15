'use client';

import { cleanName, useEnquiry } from '@/lib/useEnquiry';

export default function ContactForm() {
  const { state, error, submit } = useEnquiry('contact');

  if (state === 'done') {
    return (
      <div className="form-done" role="status">
        <h3>
          Message <span className="script">received.</span>
        </h3>
        <p>Manamita reads everything herself and usually replies within two or three days.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="hp" aria-hidden="true">
        <label htmlFor="k-company">Company</label>
        <input id="k-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="k-name">Your name</label>
          <input
            id="k-name"
            name="name"
            autoComplete="name"
            required
            onInput={(e) => (e.currentTarget.value = cleanName(e.currentTarget.value))}
          />
        </div>
        <div className="field">
          <label htmlFor="k-email">Email</label>
          <input id="k-email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>

      <div className="field">
        <label htmlFor="k-message">Message</label>
        <textarea
          id="k-message"
          name="message"
          required
          placeholder="An artwork enquiry, a shipping question, an exhibition, or just hello."
        />
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div>
        <button className="btn" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
    </form>
  );
}
