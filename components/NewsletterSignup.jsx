'use client';

import { useState } from 'react';

export default function NewsletterSignup() {
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch('/api/newsletter', { method: 'POST', body: data });
      if (!res.ok) throw new Error('bad');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="newsletter">
      <div className="newsletter-inner">
        <div className="newsletter-copy">
          <span className="section-label">Stay Informed</span>
          <h2 className="section-title" style={{ marginBottom: '.5rem' }}>
            Clean Energy <span className="hl">Insights</span>
          </h2>
          <p className="section-desc" style={{ margin: 0 }}>
            Occasional updates on aluminum-air technology, the market, and the economics of clean
            power. No spam.
          </p>
        </div>

        <form className="newsletter-form" onSubmit={handleSubmit}>
          <div style={{ display: 'none' }}>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <input
            type="email"
            name="email"
            required
            placeholder="you@company.com"
            aria-label="Email address"
            className="newsletter-input"
          />
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Subscribing…' : 'Subscribe'}
          </button>
        </form>

        {status === 'success' && (
          <p className="newsletter-msg success">You&apos;re subscribed. Thanks for joining us.</p>
        )}
        {status === 'error' && (
          <p className="newsletter-msg error">Something went wrong. Please try again.</p>
        )}
      </div>
    </div>
  );
}
