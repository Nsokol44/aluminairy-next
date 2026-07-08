'use client';

import { useState } from 'react';

const CONTACT_EMAIL = 'bwashington@aluminairy.com';

export default function NewsletterSignup() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;

    // Honeypot
    if (form.website && form.website.value) return;

    const email = form.email.value.trim();
    if (!email) return;

    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      'Newsletter signup'
    )}&body=${encodeURIComponent(
      `Please add me to the AluminAiry newsletter.\n\nEmail: ${email}\n`
    )}`;

    window.location.href = href;
    setSent(true);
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
          <button type="submit" className="btn btn-primary">
            Subscribe
          </button>
        </form>

        {sent && (
          <p className="newsletter-msg success">
            Your email app should have opened — just hit send to confirm. If it didn&apos;t, email us
            at {CONTACT_EMAIL}.
          </p>
        )}
      </div>
    </div>
  );
}
