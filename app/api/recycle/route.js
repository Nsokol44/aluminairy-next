import { NextResponse } from 'next/server';
import { sendEmail } from '../../../lib/email';

export async function POST(request) {
  try {
    const form = await request.formData();

    if (form.get('website')) {
      return NextResponse.json({ ok: true });
    }

    const name = (form.get('name') || '').toString().trim();
    const email = (form.get('email') || '').toString().trim();

    if (!name || !email) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    const file = form.get('upload_document');
    const fields = {
      streetAddress: (form.get('street_address') || '').toString(),
      city: (form.get('city') || '').toString(),
      stateProvince: (form.get('state_province') || '').toString(),
      zipCode: (form.get('zip_code') || '').toString(),
      country: (form.get('country') || '').toString(),
      aluminumForm: form.getAll('aluminum_form').map((v) => v.toString()).join(', '),
      quantity: (form.get('quantity') || '').toString(),
      upload: file && typeof file === 'object' && file.name ? `${file.name} (${file.size} bytes)` : 'none',
    };

    await sendEmail({
      subject: `[Recycle] Aluminum recycling request — ${name}`,
      text:
        `Name: ${name}\nEmail: ${email}\n` +
        `Address: ${fields.streetAddress}, ${fields.city}, ${fields.stateProvince} ${fields.zipCode} ${fields.country}\n` +
        `Material: ${fields.aluminumForm}\nQuantity: ${fields.quantity}\nUpload: ${fields.upload}\n\n` +
        `Received: ${new Date().toISOString()}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[recycle] error', err);
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}
