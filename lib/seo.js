export const SITE = {
  name: 'AluminAiry',
  url: 'https://aluminairy.com',
  defaultOg: '/images/BatteryBanner.jpg',
  twitter: '@aluminairy',
};

// Build a per-page Metadata object with a canonical URL and Open Graph/Twitter cards.
export function pageMetadata({ title, description, path = '/', image, type = 'website', keywords }) {
  const url = `${SITE.url}${path}`;
  const ogImage = image || SITE.defaultOg;
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      type,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}
