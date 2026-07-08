'use client';

import { Analytics as VercelAnalytics } from '@vercel/analytics/react';

// Vercel Web Analytics — shows page views and visitor counts in your Vercel
// dashboard. No keys or config needed: deploy on Vercel and enable "Analytics"
// for the project in the Vercel dashboard, and data starts flowing automatically.
export default function Analytics() {
  return <VercelAnalytics />;
}
