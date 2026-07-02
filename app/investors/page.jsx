import Link from 'next/link';
import PageHero from '../../components/PageHero';
import FaqList from '../../components/FaqList';
import JsonLd from '../../components/JsonLd';
import { investors as inv } from '../../lib/content';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: 'Investors — Clean Energy Investment',
  description:
    'The aluminum-air battery market is projected to reach $23 billion by 2030. Invest in AluminAiry and the future of clean, scalable energy.',
  path: '/investors',
  image: inv.hero.image,
});

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: inv.faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
};

export default function InvestorsPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <PageHero image={inv.hero.image} label={inv.hero.label}>
        <h1 className="section-title" style={{ fontSize: 'clamp(3rem,8vw,6rem)' }}>
          Invest In <span className="hl">{inv.hero.title}</span>
        </h1>
      </PageHero>

      {/* INTRO */}
      <section style={{ background: 'var(--surface)', padding: '6rem 2rem' }}>
        <div className="container-sm" style={{ textAlign: 'center' }}>
          <span className="section-label">{inv.introLabel}</span>
          <h2 className="section-title">{inv.introTitle}</h2>
          <p className="section-desc" style={{ margin: '0 auto 2.5rem' }}>{inv.introDesc}</p>
          <Link href="/contact" className="btn btn-primary">{inv.introBtn}</Link>
        </div>
      </section>

      {/* INVESTMENT STATS */}
      <section className="specs-section">
        <div className="container">
          <div className="section-center" style={{ marginBottom: '2.5rem' }}>
            <span className="section-label">{inv.statsLabel}</span>
            <h2 className="section-title">{inv.statsTitle}</h2>
          </div>
          <div className="specs-grid">
            {inv.stats.map((sp, i) => (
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

      {/* PARTNER LOGOS */}
      <section className="logos-section">
        <div className="container">
          <div className="section-center" style={{ marginBottom: '2.5rem' }}>
            <span className="section-label">{inv.logosLabel}</span>
            <h2 className="section-title">{inv.logosTitle}</h2>
          </div>
          <div className="logos-grid">
            {inv.logos.map((l, i) => (
              <div className="logo-card" key={i}>
                <img src={l.src} alt={l.alt} loading="lazy" height={50} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section">
        <div className="container">
          <div className="section-center" style={{ marginBottom: '2.5rem' }}>
            <span className="section-label">{inv.faqLabel}</span>
            <h2 className="section-title">{inv.faqTitle}</h2>
          </div>
          <FaqList faqs={inv.faqs} />
        </div>
      </section>
    </>
  );
}
