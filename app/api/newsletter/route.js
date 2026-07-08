import { NextResponse } from 'next/server';
import { sendEmail } from '../../../lib/email';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const form = await request.formData();

    // Honeypot
    if (form.get('website')) {
      return NextResponse.json({ ok: true });
    }

    const email = (form.get('email') || '').toString().trim();
    if (!email || !EMAIL_RE.test(email)) {
      return NextResponse.json({ ok: false, error: 'Invalid email' }, { status: 400 });
    }

    // Notifies the team. To push into a real list (Resend Audiences, Mailchimp,
    // etc.), add that call here — the endpoint and UI are already wired.
    await sendEmail({
      subject: `[Newsletter] New subscriber: ${email}`,
      text: `New newsletter signup: ${email}\nReceived: ${new Date().toISOString()}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[newsletter] error', err);
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}
