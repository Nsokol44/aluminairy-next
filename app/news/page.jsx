import { posts } from '../../lib/content';
import { pageMetadata, SITE } from '../../lib/seo';
import NewsGrid from '../../components/NewsGrid';
import NewsletterSignup from '../../components/NewsletterSignup';
import JsonLd from '../../components/JsonLd';

export const metadata = pageMetadata({
  title: 'News & Insights',
  description:
    'Insights on aluminum-air battery technology, the clean energy market, and the ROI of recycled-aluminum power — plus the latest AluminAiry announcements.',
  path: '/news',
});

export default function NewsPage() {
  // ItemList structured data for the article collection.
  const listJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: posts.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE.url}/news/${p.slug}`,
      name: p.title,
    })),
  };

  return (
    <>
      <JsonLd data={listJsonLd} />
      <section className="page-hero">
        <div className="page-hero-content">
          <span className="section-label">News &amp; Insights</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem,6vw,5rem)' }}>
            AluminAiry <span className="hl">Insights</span>
          </h1>
          <p className="section-desc" style={{ maxWidth: '640px', margin: '1rem auto 0' }}>
            Deep dives on aluminum-air technology, the clean-energy market, and the economics of
            recycled-aluminum power.
          </p>
        </div>
      </section>

      <section className="blog-section">
        <div className="container">
          <NewsGrid posts={posts} />
        </div>
      </section>

      <section style={{ background: 'var(--surface)', padding: '4rem 2rem 6rem' }}>
        <div className="container-sm">
          <NewsletterSignup />
        </div>
      </section>
    </>
  );
}
