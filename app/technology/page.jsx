import PageHero from '../../components/PageHero';
import RecycleForm from '../../components/RecycleForm';
import PerformanceChart from '../../components/PerformanceChart';
import { technology as t } from '../../lib/content';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: 'Technology — Aluminum-Air Battery',
  description:
    'AluminAiry aluminum-air battery technology: 1–1.2V per cell, up to 1,500 miles EV range, water-based electrolyte, and a sellable ATH byproduct.',
  path: '/technology',
  image: t.hero.image,
});

export default function TechnologyPage() {
  return (
    <>
      <PageHero image={t.hero.image} label={t.hero.label}>
        <h1 className="section-title" style={{ fontSize: 'clamp(3rem,8vw,6rem)' }}>
          {t.hero.title} <span className="hl">Energy.</span>
        </h1>
      </PageHero>

      {/* INTRO */}
      <section style={{ background: 'var(--surface2)', padding: '5rem 2rem' }}>
        <div className="container-sm">
          <p style={{ fontSize: '1.1rem', color: 'var(--gray)', lineHeight: 1.85, marginBottom: '1.5rem' }}>
            AluminAiry&apos;s battery technology is based on aluminum-air batteries, which generate
            electricity through a reaction between aluminum and oxygen from the air. This approach
            offers one of the highest energy densities among all battery types — enabling electric
            vehicles to achieve ranges of up to{' '}
            <strong style={{ color: 'var(--white)' }}>1,500 miles on a single charge</strong> —
            while remaining lightweight and simple in design.
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--gray)', lineHeight: 1.85 }}>
            Instead of recharging electrically, these batteries are &quot;refueled&quot; by quickly
            swapping aluminum plates — as fast and convenient as filling a gas tank. With aluminum
            being abundant and fully recyclable, AluminAiry provides a{' '}
            <strong style={{ color: 'var(--white)' }}>
              sustainable, scalable, and cost-effective solution
            </strong>{' '}
            for clean energy storage and mobility.
          </p>
        </div>
      </section>

      {/* SPECS */}
      <section className="specs-section">
        <div className="container">
          <div className="section-center" style={{ marginBottom: '2.5rem' }}>
            <span className="section-label">{t.specsLabel}</span>
            <h2 className="section-title">{t.specsTitle}</h2>
          </div>
          <div className="specs-grid">
            {t.specs.map((sp, i) => (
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

      {/* PERFORMANCE CHART */}
      <section style={{ background: 'var(--bg)', padding: '5rem 2rem' }}>
        <div className="container-sm">
          <div className="section-center" style={{ marginBottom: '2.5rem' }}>
            <span className="section-label">Proven Performance</span>
            <h2 className="section-title">A Record for Power Density</h2>
            <p className="section-desc" style={{ margin: '0 auto' }}>
              Peer-reviewed research took a baseline cell from 64 mW/cm² to a record{' '}
              <strong style={{ color: 'var(--white)' }}>710 mW/cm²</strong> peak power density — the
              highest reported for aluminum-air on an anode-area basis.
            </p>
          </div>
          <PerformanceChart />
        </div>
      </section>

      {/* HOW IT WORKS SPLIT */}
      <section className="split-section" id="how-it-works">
        <div className="container">
          <div className="split-grid reveal">
            <div className="split-image">
              <img src={t.hiw.image} alt="AluminAiry technology diagram" width={900} height={600} loading="lazy" />
            </div>
            <div className="split-text">
              <span className="section-label">{t.hiw.label}</span>
              <h2 className="section-title">{t.hiw.title}</h2>
              <p className="section-desc" style={{ marginBottom: '1.5rem' }}>{t.hiw.p1}</p>
              <p className="section-desc" style={{ marginBottom: '1.5rem' }}>{t.hiw.p2}</p>
              <p className="section-desc">{t.hiw.p3}</p>
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="split-section" id="applications" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-center" style={{ marginBottom: '3rem' }}>
            <span className="section-label">{t.appsLabel}</span>
            <h2 className="section-title">{t.appsTitle}</h2>
          </div>
          <div className="cards-grid">
            {t.apps.map((a, i) => (
              <article
                key={i}
                className={`feature-card reveal${i > 0 ? ` reveal-delay-${Math.min(i, 4)}` : ''}`}
              >
                <div className="card-icon">{a.icon}</div>
                <h3 className="card-title">{a.title}</h3>
                <p className="card-desc">{a.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <div className="cta-band">
        <div className="container">
          <h2 className="section-title">{t.ctaTitle}</h2>
          <p className="section-desc">{t.ctaDesc}</p>
        </div>
      </div>

      {/* RECYCLE FORM */}
      <section id="recycle" style={{ background: 'var(--bg)', padding: '6rem 2rem' }}>
        <div className="container-sm">
          <div className="section-center" style={{ marginBottom: '2.5rem' }}>
            <span className="section-label">Join the Circular Economy</span>
            <h2 className="section-title">
              Recycle <span className="hl">With Us</span>
            </h2>
          </div>
          <div className="contact-form-wrapper">
            <RecycleForm />
          </div>
        </div>
      </section>
    </>
  );
}
