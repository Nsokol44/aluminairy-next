import { posts } from '../lib/content';

const BASE = 'https://aluminairy.com';

export default function sitemap() {
  const staticRoutes = [
    { url: '/', changeFrequency: 'weekly', priority: 1 },
    { url: '/technology', changeFrequency: 'monthly', priority: 0.9 },
    { url: '/solutions', changeFrequency: 'monthly', priority: 0.9 },
    { url: '/materials', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/mission', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/investors', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/contact', changeFrequency: 'yearly', priority: 0.6 },
    { url: '/news', changeFrequency: 'weekly', priority: 0.7 },
  ].map((r) => ({
    url: `${BASE}${r.url}`,
    lastModified: new Date(),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const postRoutes = posts.map((p) => ({
    url: `${BASE}/news/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...postRoutes];
}
