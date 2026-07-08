import { NextResponse } from 'next/server';
import { sendEmail } from '../../../lib/email';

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

    const subject = (form.get('subject') || 'General Inquiry').toString();

    await sendEmail({
      subject: `[Contact] ${subject} — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}\n\nReceived: ${new Date().toISOString()}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[contact] error', err);
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}
