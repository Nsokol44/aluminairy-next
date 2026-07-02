'use client';

import Link from 'next/link';
import { useState } from 'react';

function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
}

export default function NewsGrid({ posts }) {
  const categories = ['All', ...Array.from(new Set(posts.map((p) => p.category || 'News')))];
  const [active, setActive] = useState('All');

  const filtered =
    active === 'All' ? posts : posts.filter((p) => (p.category || 'News') === active);

  return (
    <>
      <div className="news-filters" role="tablist" aria-label="Filter articles by category">
        {categories.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={active === cat}
            className={`news-filter${active === cat ? ' active' : ''}`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="blog-grid">
        {filtered.map((p) => (
          <Link key={p.slug} href={`/news/${p.slug}`} className="blog-card">
            {p.image && <img src={p.image} alt={p.title} loading="lazy" />}
            <div className="blog-card-body">
              <p className="blog-date">
                {(p.category || 'News')}
                {p.readTime ? ` • ${p.readTime}` : ''} • {formatDate(p.date)}
              </p>
              <h2 className="blog-card-title">{p.title}</h2>
              <p className="blog-card-excerpt">{p.excerpt}</p>
              <span className="blog-read-more">Read More &rarr;</span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
