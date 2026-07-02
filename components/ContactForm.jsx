'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch('/api/contact', { method: 'POST', body: data });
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
    <>
      {status === 'success' && (
        <div className="alert alert-success">
          Message sent! We&apos;ll be in touch within 1–2 business days.
        </div>
      )}
      {status === 'error' && (
        <div className="alert alert-error">Something went wrong. Please try again.</div>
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
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Sending…' : 'Send Message \u2192'}
          </button>
        </div>
      </form>
    </>
  );
}
