import Link from 'next/link';
import { home, posts } from '../lib/content';
import { pageMetadata } from '../lib/seo';

export const metadata = {
  ...pageMetadata({
    title: 'AluminAiry — Aluminum-Air Battery Technology | Clean Energy',
    description:
      "AluminAiry's non-flammable, fully-recyclable, zero-emission aluminum-air generator turns post-consumer aluminum into sustainable, uninterrupted clean energy.",
    path: '/',
    image: home.hero.image,
  }),
  title: {
    absolute: 'AluminAiry — Aluminum-Air Battery Technology | Clean Energy',
  },
};

function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
}

export default function HomePage() {
  const tickerStats = [...home.stats, ...home.stats];
  const latest = posts.slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="hero" aria-label="AluminAiry — Aluminum-Air Battery Technology">
        <div className="hero-bg">
          <img
            src={home.hero.image}
            alt="Aluminum-air battery technology — clean energy from recycled aluminum"
            className="hero-bg-img"
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            {home.hero.badge}
          </div>
          <h1 className="hero-title">
            <span className="line-n">{home.hero.line1}</span>
            <span className="line-n">{home.hero.line2}</span>
            <span className="line-g">{home.hero.line3}</span>
          </h1>
          <p className="hero-subtitle">{home.hero.subtitle}</p>
          <div className="hero-actions">
            <Link href="/technology" className="btn btn-primary">
              {home.hero.btn1}
            </Link>
            <Link href="/investors" className="btn btn-outline">
              {home.hero.btn2}
            </Link>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="stats-ticker" aria-label="Key statistics">
        <div className="ticker-track">
          {tickerStats.map((s, i) => (
            <span key={i} style={{ display: 'contents' }}>
              <div className="ticker-item">
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
              <span className="ticker-divider" aria-hidden="true">
                &#x26A1;
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* BENEFITS */}
      <section className="section-center" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <span className="section-label">{home.benefitsLabel}</span>
          <h2 className="section-title">{home.benefitsTitle}</h2>
          <p className="section-desc" style={{ margin: '0 auto 3rem' }}>
            {home.benefitsDesc}
          </p>
          <div className="cards-grid">
            {home.benefits.map((b, i) => (
              <article
                key={i}
                className={`feature-card reveal${i > 0 ? ` reveal-delay-${Math.min(i, 4)}` : ''}`}
              >
                <div className="card-icon">{b.icon}</div>
                <h3 className="card-title">{b.title}</h3>
                <p className="card-desc">{b.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="process-section" id="how-it-works">
        <div className="container">
          <div className="section-center" style={{ marginBottom: '3.5rem' }}>
            <span className="section-label">{home.processLabel}</span>
            <h2 className="section-title">{home.processTitle}</h2>
          </div>
          <div className="process-steps">
            {home.steps.map((s, i) => (
              <div
                key={i}
                className={`process-step reveal${i > 0 ? ` reveal-delay-${Math.min(i, 4)}` : ''}`}
              >
                <div className="step-num">{s.num}</div>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* MISSION SPLIT */}
      <section className="split-section">
        <div className="container">
          <div className="split-grid">
            <div className="split-image reveal">
              <img
                src={home.mission.image}
                alt="AluminAiry circular economy process"
                width={900}
                height={600}
                loading="lazy"
              />
            </div>
            <div className="split-text reveal reveal-delay-1">
              <span className="section-label">{home.mission.label}</span>
              <h2 className="section-title">{home.mission.title}</h2>
              <p className="section-desc" style={{ marginBottom: '2rem' }}>
                {home.mission.desc}
              </p>
              <Link href="/mission" className="btn btn-primary">
                {home.mission.btn}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TECH SPECS */}
      <section className="specs-section">
        <div className="container">
          <div className="section-center" style={{ marginBottom: '3rem' }}>
            <span className="section-label">{home.specsLabel}</span>
            <h2 className="section-title">{home.specsTitle}</h2>
          </div>
          <div className="specs-grid">
            {home.specs.map((sp, i) => (
              <div
                key={i}
                className={`spec-card reveal${i > 0 ? ` reveal-delay-${Math.min(i, 4)}` : ''}`}
              >
                <div className="spec-value">{sp.value}</div>
                <div className="spec-label">{sp.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <div className="cta-band">
        <div className="container">
          <h2 className="section-title">{home.ctaTitle}</h2>
          <p className="section-desc">{home.ctaDesc}</p>
          <Link href="/technology#recycle" className="btn btn-primary" style={{ marginTop: '2rem' }}>
            {home.ctaBtn}
          </Link>
        </div>
      </div>

      {/* NEWS */}
      <section className="blog-section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '2.5rem',
            }}
          >
            <div>
              <span className="section-label">Latest Updates</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                AluminAiry <span className="hl">In The News</span>
              </h2>
            </div>
            <Link href="/news" className="btn btn-outline">
              See All Posts &#x2192;
            </Link>
          </div>
          <div className="blog-grid">
            {latest.map((p) => (
              <Link key={p.slug} href={`/news/${p.slug}`} className="blog-card">
                {p.image && (
                  <img src={p.image} alt={p.title} loading="lazy" width={600} height={400} />
                )}
                <div className="blog-card-body">
                  <p className="blog-date">{formatDate(p.date)}</p>
                  <h3 className="blog-card-title">{p.title}</h3>
                  <p className="blog-card-excerpt">{p.excerpt}</p>
                  <span className="blog-read-more">Read More &#x2192;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section style={{ background: 'var(--surface)', padding: '6rem 2rem' }}>
        <div className="container">
          <div className="split-grid">
            <div className="split-text reveal">
              <span className="section-label">{home.contact.label}</span>
              <h2 className="section-title">{home.contact.title}</h2>
              <p className="section-desc" style={{ marginBottom: '2rem' }}>
                {home.contact.desc}
              </p>
              <Link href="/contact" className="btn btn-primary">
                {home.contact.btn}
              </Link>
            </div>
            <div className="split-image reveal reveal-delay-1">
              <img
                src={home.contact.image}
                alt="AluminAiry team"
                width={900}
                height={600}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
