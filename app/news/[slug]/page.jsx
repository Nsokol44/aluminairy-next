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
    keywords: post.keywords,
  });
}

function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function Block({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="article-h2">{block.text}</h2>;
    case 'h3':
      return <h3 className="article-h3">{block.text}</h3>;
    case 'quote':
      return <blockquote className="article-quote">{block.text}</blockquote>;
    case 'callout':
      return (
        <div className="article-callout">
          <p>{block.text}</p>
        </div>
      );
    case 'list':
      return (
        <ul className="article-list">
          {block.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      );
    case 'p':
    default:
      return <p className="article-p">{block.text}</p>;
  }
}

export default function PostPage({ params }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const blocks =
    post.body ||
    (post.content ? post.content.split('\n\n').map((t) => ({ type: 'p', text: t })) : []);

  const isArticle = post.category && post.category !== 'News';

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': isArticle ? 'Article' : 'NewsArticle',
    headline: post.title,
    description: post.excerpt,
    image: [`${SITE.url}${post.image}`],
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: post.author || 'AluminAiry', url: SITE.url },
    publisher: {
      '@type': 'Organization',
      name: 'AluminAiry',
      logo: { '@type': 'ImageObject', url: `${SITE.url}/images/logo.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE.url}/news/${post.slug}` },
    ...(post.keywords ? { keywords: post.keywords.join(', ') } : {}),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
      { '@type': 'ListItem', position: 2, name: 'News', item: `${SITE.url}/news` },
      { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE.url}/news/${post.slug}` },
    ],
  };

  const related = posts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => {
      const aMatch = a.category === post.category ? 0 : 1;
      const bMatch = b.category === post.category ? 0 : 1;
      return aMatch - bMatch || new Date(b.date) - new Date(a.date);
    })
    .slice(0, 3);

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <article>
        <section className="page-hero article-hero">
          {post.image && (
            <img className="page-hero-bg" src={post.image} alt={post.title} loading="eager" />
          )}
          <div className="page-hero-content">
            {post.category && <span className="section-label">{post.category}</span>}
            <h1
              className="section-title"
              style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', maxWidth: '900px', margin: '0 auto' }}
            >
              {post.title}
            </h1>
            <p className="article-meta">
              {post.author && <span>{post.author}</span>}
              {post.author && <span className="dot" aria-hidden="true">&bull;</span>}
              <span>{formatDate(post.date)}</span>
              {post.readTime && <span className="dot" aria-hidden="true">&bull;</span>}
              {post.readTime && <span>{post.readTime}</span>}
            </p>
          </div>
        </section>

        <section style={{ background: 'var(--bg)', padding: '4rem 2rem 5rem' }}>
          <div className="container-sm">
            <div className="article-body">
              {blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>

            {post.references && post.references.length > 0 && (
              <div className="article-references">
                <h2 className="article-h3">References &amp; Sources</h2>
                <ol>
                  {post.references.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ol>
              </div>
            )}

            <div className="article-back">
              <Link href="/news" className="btn btn-outline">
                &larr; Back to News
              </Link>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="blog-section" style={{ background: 'var(--surface)' }}>
            <div className="container">
              <span className="section-label">Keep Reading</span>
              <h2 className="section-title" style={{ marginBottom: '2.5rem' }}>
                Related <span className="hl">Articles</span>
              </h2>
              <div className="blog-grid">
                {related.map((p) => (
                  <Link key={p.slug} href={`/news/${p.slug}`} className="blog-card">
                    {p.image && <img src={p.image} alt={p.title} loading="lazy" />}
                    <div className="blog-card-body">
                      <p className="blog-date">
                        {p.category} &bull; {formatDate(p.date)}
                      </p>
                      <h3 className="blog-card-title">{p.title}</h3>
                      <p className="blog-card-excerpt">{p.excerpt}</p>
                      <span className="blog-read-more">Read More &rarr;</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </>
  );
}
