import { Resend } from 'resend';

// Central email sender. Wired for Resend but inert until configured, so the
// app builds and runs with zero setup. To enable real delivery, set:
//   RESEND_API_KEY   — your Resend API key
//   CONTACT_TO       — where submissions should be delivered
//   CONTACT_FROM     — a verified sender (e.g. "AluminAiry <hello@aluminairy.com>")
// Until RESEND_API_KEY is set, submissions are logged to the server console
// and treated as successful, so nothing breaks in development.
export async function sendEmail({ subject, text }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM || 'AluminAiry <onboarding@resend.dev>';

  if (!apiKey || !to) {
    console.log('[email:disabled]', { subject, text });
    return { delivered: false, reason: 'not-configured' };
  }

  const resend = new Resend(apiKey);
  await resend.emails.send({ from, to, subject, text });
  return { delivered: true };
}
