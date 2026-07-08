'use client';

import { useState } from 'react';

const CONTACT_EMAIL = 'bwashington@aluminairy.com';

export default function RecycleForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;

    // Honeypot — silently ignore bots.
    if (form.website && form.website.value) return;

    const get = (n) => (form[n] ? form[n].value.trim() : '');
    // Checkboxes share the name "aluminum_form" — collect all checked values.
    const materials = Array.from(
      form.querySelectorAll('input[name="aluminum_form"]:checked')
    )
      .map((el) => el.value)
      .join(', ');

    const hasUpload = form.upload_document && form.upload_document.files.length > 0;

    const mailSubject = `[Recycle] Aluminum recycling request — ${get('name')}`;
    const body =
      `Name: ${get('name')}\n` +
      `Email: ${get('email')}\n` +
      `Address: ${get('street_address')}, ${get('city')}, ${get('state_province')} ${get(
        'zip_code'
      )} ${get('country')}\n` +
      `Material type: ${materials || '(not specified)'}\n` +
      `Quantity (lbs): ${get('quantity')}\n` +
      (hasUpload
        ? `\nNote: please remember to attach your photo to this email before sending.\n`
        : '');

    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = href;
    setSent(true);
  }

  return (
    <>
      {sent && (
        <div className="alert alert-success">
          Your email app should have opened with your request ready to send. If you selected a photo,
          please attach it in that email. If nothing opened, email us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--blue-lt)' }}>
            {CONTACT_EMAIL}
          </a>
          .
        </div>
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
          <button type="submit" className="btn btn-primary">
            Submit Recycling Request &rarr;
          </button>
        </div>
      </form>
    </>
  );
}
