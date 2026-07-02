import { NextResponse } from 'next/server';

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
    const payload = {
      name,
      email,
      streetAddress: (form.get('street_address') || '').toString(),
      city: (form.get('city') || '').toString(),
      stateProvince: (form.get('state_province') || '').toString(),
      zipCode: (form.get('zip_code') || '').toString(),
      country: (form.get('country') || '').toString(),
      aluminumForm: form.getAll('aluminum_form').map((v) => v.toString()),
      quantity: (form.get('quantity') || '').toString(),
      upload:
        file && typeof file === 'object' && 'name' in file && file.name
          ? { filename: file.name, size: file.size }
          : null,
      receivedAt: new Date().toISOString(),
    };

    // TODO: persist submission and/or notify the team via email.
    console.log('[recycle] submission', payload);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[recycle] error', err);
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}
