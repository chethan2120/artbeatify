'use client';

import { useEnquiry } from '@/lib/useEnquiry';
import Pulse from './Pulse';

export default function Newsletter() {
  const { state, error, submit } = useEnquiry('newsletter');

  return (
    <section className="section letters" aria-labelledby="letters-heading">
      <div className="wrap split">
        <div>
          <p className="eyebrow">Newsletter</p>
          <h2 id="letters-heading">
            Letters from <span className="script">the studio</span>
          </h2>
          <p>
            A quiet note whenever a new original, collection or studio story is added. Nothing else,
            no more than once a month.
          </p>
          <div style={{ marginTop: '2.5rem', maxWidth: 220 }}>
            <Pulse />
          </div>
        </div>

        {state === 'done' ? (
          <div className="form-done" role="status">
            <h3>You’re on the list.</h3>
            <p>The next letter goes out when the next painting is finished.</p>
          </div>
        ) : (
          <form className="form" onSubmit={submit} noValidate>
            <div className="hp" aria-hidden="true">
              <label htmlFor="n-company">Company</label>
              <input id="n-company" name="company" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="field">
              <label htmlFor="letters-email">Email address</label>
              <input
                id="letters-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
              />
            </div>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <div>
              <button className="btn" type="submit" disabled={state === 'sending'}>
                {state === 'sending' ? 'Adding you…' : 'Keep me updated'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
