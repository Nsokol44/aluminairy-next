'use client';

import { useState } from 'react';

const CONTACT_EMAIL = 'bwashington@aluminairy.com';

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;

    // Honeypot — silently ignore bots.
    if (form.website && form.website.value) return;

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value;
    const message = form.message.value.trim();

    const mailSubject = `[Contact] ${subject} — ${name}`;
    const body =
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Subject: ${subject}\n\n` +
      `${message}\n`;

    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(body)}`;

    // Open the user's email client with everything pre-filled.
    window.location.href = href;
    setSent(true);
  }

  return (
    <>
      {sent && (
        <div className="alert alert-success">
          Your email app should have opened with your message ready to send. If it didn&apos;t, email
          us directly at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--blue-lt)' }}>
            {CONTACT_EMAIL}
          </a>
          .
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'none' }}>
          <input type="text" name="website" autoComplete="off" tabIndex={-1} />
        </div>

        <div className="form-group">
          <label htmlFor="c-name">Your Name</label>
          <input type="text" id="c-name" name="name" placeholder="Jane Smith" required />
        </div>
        <div className="form-group">
          <label htmlFor="c-email">Email Address</label>
          <input type="email" id="c-email" name="email" placeholder="jane@company.com" required />
        </div>
        <div className="form-group">
          <label htmlFor="c-subject">Subject</label>
          <select id="c-subject" name="subject" defaultValue="General Inquiry">
            <option value="General Inquiry">General Inquiry</option>
            <option value="Investment">Investment Opportunity</option>
            <option value="Partnership">Partnership / R&amp;D</option>
            <option value="Recycling">Aluminum Recycling</option>
            <option value="Media">Media / Press</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="c-msg">Message</label>
          <textarea id="c-msg" name="message" placeholder="Tell us how we can help..." required />
        </div>
        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <button type="submit" className="btn btn-primary">
            Send Message &rarr;
          </button>
        </div>
      </form>
    </>
  );
}
