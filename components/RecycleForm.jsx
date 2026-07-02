'use client';

import { useState } from 'react';

export default function RecycleForm() {
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch('/api/recycle', { method: 'POST', body: data });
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
          Thank you! We&apos;ll be in touch shortly about your aluminum recycling.
        </div>
      )}
      {status === 'error' && (
        <div className="alert alert-error">Something went wrong. Please try again.</div>
      )}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div style={{ display: 'none' }}>
          <input type="text" name="website" autoComplete="off" tabIndex={-1} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
          <div className="form-group">
            <label htmlFor="r-name">Name</label>
            <input type="text" id="r-name" name="name" placeholder="Your full name" required />
          </div>
          <div className="form-group">
            <label htmlFor="r-email">Email</label>
            <input type="email" id="r-email" name="email" placeholder="your@email.com" required />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="r-addr">Street Address</label>
          <input type="text" id="r-addr" name="street_address" placeholder="123 Main St" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
          <div className="form-group">
            <label htmlFor="r-city">City</label>
            <input type="text" id="r-city" name="city" placeholder="City" />
          </div>
          <div className="form-group">
            <label htmlFor="r-state">State/Province</label>
            <input type="text" id="r-state" name="state_province" placeholder="TN" />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
          <div className="form-group">
            <label htmlFor="r-zip">ZIP Code</label>
            <input type="text" id="r-zip" name="zip_code" placeholder="37916" />
          </div>
          <div className="form-group">
            <label htmlFor="r-country">Country</label>
            <select id="r-country" name="country" defaultValue="">
              <option value="">Select Country</option>
              <option value="USA">United States</option>
              <option value="CAN">Canada</option>
              <option value="MEX">Mexico</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>Aluminum Material Type</label>
          <div className="checkbox-group">
            <label className="checkbox-label">
              <input type="checkbox" name="aluminum_form" value="Cans" /> Cans
            </label>
            <label className="checkbox-label">
              <input type="checkbox" name="aluminum_form" value="Scrap" /> Scrap
            </label>
            <label className="checkbox-label">
              <input type="checkbox" name="aluminum_form" value="Sheet" /> Sheet
            </label>
            <label className="checkbox-label">
              <input type="checkbox" name="aluminum_form" value="Other" /> Other
            </label>
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="r-qty">Quantity (lbs)</label>
          <input type="text" id="r-qty" name="quantity" placeholder="e.g. 500 lbs" />
        </div>
        <div className="form-group">
          <label htmlFor="r-doc">Upload Photo (Optional)</label>
          <input
            type="file"
            id="r-doc"
            name="upload_document"
            accept="image/*,.pdf"
            style={{
              background: 'var(--bg)',
              border: '1px solid rgba(59,130,246,.2)',
              borderRadius: 'var(--radius)',
              padding: '.7rem',
              width: '100%',
              color: 'var(--gray)',
            }}
          />
          <p style={{ fontSize: '.82rem', color: 'var(--gray)', marginTop: '.4rem' }}>
            Attach a photo of the aluminum material you&apos;d like to recycle.
          </p>
        </div>
        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Submitting…' : 'Submit Recycling Request \u2192'}
          </button>
        </div>
      </form>
    </>
  );
}
