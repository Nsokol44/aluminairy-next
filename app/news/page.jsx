import Link from 'next/link';
import { posts } from '../../lib/content';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: 'News',
  description: 'The latest updates, awards, and announcements from AluminAiry.',
  path: '/news',
});

function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
}

export default function NewsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-content">
          <span className="section-label">Latest Updates</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem,6vw,5rem)' }}>
            AluminAiry <span className="hl">News</span>
          </h1>
        </div>
      </section>

      <section className="blog-section">
        <div className="container">
          <div className="blog-grid">
            {posts.map((p) => (
              <Link key={p.slug} href={`/news/${p.slug}`} className="blog-card">
                {p.image && <img src={p.image} alt={p.title} loading="lazy" />}
                <div className="blog-card-body">
                  <p className="blog-date">{formatDate(p.date)}</p>
                  <h2 className="blog-card-title">{p.title}</h2>
                  <p className="blog-card-excerpt">{p.excerpt}</p>
                  <span className="blog-read-more">Read More &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
