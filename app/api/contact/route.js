import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const form = await request.formData();

    // Honeypot — bots fill hidden "website" field
    if (form.get('website')) {
      return NextResponse.json({ ok: true });
    }

    const name = (form.get('name') || '').toString().trim();
    const email = (form.get('email') || '').toString().trim();
    const message = (form.get('message') || '').toString().trim();

    if (!name || !email || !message) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    const payload = {
      name,
      email,
      subject: (form.get('subject') || 'General Inquiry').toString(),
      message,
      receivedAt: new Date().toISOString(),
    };

    // TODO: wire up email delivery (e.g. Resend, SendGrid, Nodemailer) or a database.
    // Configure CONTACT_TO / SMTP credentials in environment variables.
    console.log('[contact] submission', payload);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[contact] error', err);
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}
