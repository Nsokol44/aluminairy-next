import Link from 'next/link';
import PageHero from '../../components/PageHero';
import { mission as m } from '../../lib/content';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: 'Mission — Turning Waste Into Energy',
  description:
    'AluminAiry transforms overlooked aluminum waste into uninterrupted clean energy, closing the loop on a circular energy economy.',
  path: '/mission',
  image: m.hero.image,
});

export default function MissionPage() {
  return (
    <>
      <PageHero image={m.hero.image} label={m.hero.label}>
        <h1 className="section-title" style={{ fontSize: 'clamp(3rem,8vw,6rem)' }}>
          Our <span className="hl">{m.hero.title}</span>
        </h1>
      </PageHero>

      {/* MISSION STATEMENT */}
      <section style={{ background: 'var(--surface2)', padding: '6rem 2rem' }}>
        <div className="container-sm" style={{ textAlign: 'center' }}>
          <span className="section-label">{m.stmtLabel}</span>
          <h2 className="section-title">{m.stmtTitle}</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--gray)', lineHeight: 1.85, marginBottom: '1.5rem' }}>
            {m.stmtP1}
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--gray)', lineHeight: 1.85 }}>{m.stmtP2}</p>
        </div>
      </section>

      {/* VISION CARDS */}
      <section style={{ background: 'var(--bg)', padding: '6rem 2rem' }}>
        <div className="container">
          <div className="section-center" style={{ marginBottom: '3.5rem' }}>
            <span className="section-label">{m.visionLabel}</span>
            <h2 className="section-title">{m.visionTitle}</h2>
          </div>
          <div className="cards-grid">
            {m.cards.map((c, i) => (
              <article
                key={i}
                className={`feature-card reveal${i > 0 ? ` reveal-delay-${Math.min(i, 4)}` : ''}`}
              >
                <div className="card-icon">{c.icon}</div>
                <h3 className="card-title">{c.title}</h3>
                <p className="card-desc">{c.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* CIRCULAR ECONOMY SPLIT */}
      <section className="split-section">
        <div className="container">
          <div className="split-grid">
            <div className="split-image reveal">
              <img src={m.circ.image} alt="AluminAiry circular economy diagram" width={900} height={600} loading="lazy" />
            </div>
            <div className="split-text reveal reveal-delay-1">
              <span className="section-label">{m.circ.label}</span>
              <h2 className="section-title">{m.circ.title}</h2>
              <p className="section-desc" style={{ marginBottom: '1.5rem' }}>{m.circ.p1}</p>
              <p className="section-desc" style={{ marginBottom: '1.5rem' }}>{m.circ.p2}</p>
              <p className="section-desc">{m.circ.p3}</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS STEPS */}
      <section className="process-section">
        <div className="container">
          <div className="section-center" style={{ marginBottom: '3.5rem' }}>
            <span className="section-label">{m.procLabel}</span>
            <h2 className="section-title">{m.procTitle}</h2>
          </div>
          <div className="process-steps">
            {m.steps.map((s, i) => (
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

      {/* IMPACT STATS */}
      <section className="specs-section">
        <div className="container">
          <div className="section-center" style={{ marginBottom: '2.5rem' }}>
            <span className="section-label">{m.statsLabel}</span>
            <h2 className="section-title">{m.statsTitle}</h2>
          </div>
          <div className="specs-grid">
            {m.stats.map((sp, i) => (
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
          <h2 className="section-title">{m.ctaTitle}</h2>
          <p className="section-desc">{m.ctaDesc}</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '2rem' }}>
            <Link href="/contact" className="btn btn-primary">{m.ctaBtn1}</Link>
            <Link href="/technology#recycle" className="btn btn-outline">{m.ctaBtn2}</Link>
          </div>
        </div>
      </div>
    </>
  );
}
