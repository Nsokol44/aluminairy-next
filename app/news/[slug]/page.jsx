import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts } from '../../../lib/content';
import { pageMetadata, SITE } from '../../../lib/seo';
import JsonLd from '../../../components/JsonLd';

export const dynamicParams = true;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return { title: 'Post Not Found' };
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/news/${post.slug}`,
    image: post.image,
    type: 'article',
  });
}

function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
}

export default function PostPage({ params }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    description: post.excerpt,
    image: [`${SITE.url}${post.image}`],
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: 'AluminAiry', url: SITE.url },
    publisher: {
      '@type': 'Organization',
      name: 'AluminAiry',
      logo: { '@type': 'ImageObject', url: `${SITE.url}/images/logo.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE.url}/news/${post.slug}` },
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <section className="page-hero">
        {post.image && (
          <img className="page-hero-bg" src={post.image} alt={post.title} loading="eager" />
        )}
        <div className="page-hero-content">
          <p className="blog-date" style={{ marginBottom: '.5rem' }}>{formatDate(post.date)}</p>
          <h1
            className="section-title"
            style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', maxWidth: '820px', margin: '0 auto' }}
          >
            {post.title}
          </h1>
        </div>
      </section>

      <section style={{ background: 'var(--bg)', padding: '5rem 2rem' }}>
        <div className="container-sm">
          <div className="entry-content" style={{ fontSize: '1.05rem', color: 'var(--gray)', lineHeight: 1.9 }}>
            {post.content.split('\n\n').map((para, i) => (
              <p key={i} style={{ marginBottom: '1.5rem' }}>
                {para}
              </p>
            ))}
          </div>
          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
            <Link href="/news" className="btn btn-outline">
              &larr; Back to News
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
