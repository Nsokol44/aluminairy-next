import Script from 'next/script';

// Privacy-friendly analytics (Plausible). Inert until you set the domain.
// To enable: set NEXT_PUBLIC_PLAUSIBLE_DOMAIN in your environment
// (e.g. NEXT_PUBLIC_PLAUSIBLE_DOMAIN=aluminairy.com). No cookies, no config
// beyond that. Swap for another provider by editing this one file.
export default function Analytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain) return null;

  return (
    <Script
      defer
      data-domain={domain}
      src="https://plausible.io/js/script.js"
      strategy="afterInteractive"
    />
  );
}
