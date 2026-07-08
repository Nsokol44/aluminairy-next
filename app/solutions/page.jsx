import Link from 'next/link';
import PageHero from '../../components/PageHero';
import { solutions as s } from '../../lib/content';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: 'Solutions — Clean Backup & Standby Power by Application',
  description:
    'Non-flammable, zero-emission, grid-independent backup power for data centers, hospitals, manufacturing, telecom, and remote sites. A diesel-generator alternative built for resilience.',
  path: '/solutions',
  image: s.hero.image,
  keywords: [
    'clean backup power',
    'diesel generator alternative',
    'standby power',
    'energy resilience',
    'grid independent power',
    'off-grid power',
    'critical infrastructure power',
  ],
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero image={s.hero.image} label={s.hero.label}>
        <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem,7vw,5rem)' }}>
          {s.hero.title} <span className="hl">On Demand</span>
        </h1>
        <p className="section-desc" style={{ maxWidth: '680px', margin: '1rem auto 0' }}>
          {s.hero.subtitle}
        </p>
      </PageHero>

      {/* INTRO */}
      <section style={{ background: 'var(--surface2)', padding: '5rem 2rem' }}>
        <div className="container-sm" style={{ textAlign: 'center' }}>
          <span className="section-label">{s.introLabel}</span>
          <h2 className="section-title">{s.introTitle}</h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>{s.introDesc}</p>
        </div>
      </section>

      {/* USE CASES */}
      <section style={{ background: 'var(--bg)', padding: '6rem 2rem' }}>
        <div className="container">
          <div className="section-center" style={{ marginBottom: '3.5rem' }}>
            <span className="section-label">Applications</span>
            <h2 className="section-title">Built for the Loads That Can't Fail</h2>
          </div>
          <div className="cards-grid">
            {s.useCases.map((u, i) => (
              <article
                key={i}
                className={`feature-card reveal${i > 0 ? ` reveal-delay-${Math.min(i, 4)}` : ''}`}
              >
                <div className="card-icon">{u.icon}</div>
                <h3 className="card-title">{u.title}</h3>
                <p className="card-desc">{u.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* TCO SECTION */}
      <section className="split-section">
        <div className="container">
          <div className="section-center" style={{ marginBottom: '3rem' }}>
            <span className="section-label">{s.tcoLabel}</span>
            <h2 className="section-title">{s.tcoTitle}</h2>
            <p className="section-desc" style={{ margin: '0 auto' }}>{s.tcoDesc}</p>
          </div>
          <div className="cards-grid">
            {s.tcoPoints.map((p, i) => (
              <article
                key={i}
                className={`feature-card reveal${i > 0 ? ` reveal-delay-${Math.min(i, 4)}` : ''}`}
              >
                <h3 className="card-title">{p.title}</h3>
                <p className="card-desc">{p.desc}</p>
              </article>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link
              href="/news/aluminum-air-vs-diesel-total-cost-of-ownership"
              className="btn btn-outline"
            >
              Read the Full TCO Breakdown →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="cta-band">
        <div className="container">
          <h2 className="section-title">{s.ctaTitle}</h2>
          <p className="section-desc">{s.ctaDesc}</p>
          <Link href="/contact" className="btn btn-primary" style={{ marginTop: '2rem' }}>
            {s.ctaBtn}
          </Link>
        </div>
      </div>
    </>
  );
}
