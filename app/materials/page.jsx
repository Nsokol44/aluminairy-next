import PageHero from '../../components/PageHero';
import { materials as m } from '../../lib/content';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: 'Energy Materials — Catalysts, GDEs & Membranes',
  description:
    'AluminAiry produces gas diffusion layers, catalyst-coated membranes, and catalysts for fuel cells, metal-air batteries, and flow batteries — up to 20% cheaper and delivered up to 25% faster than large-scale manufacturers.',
  path: '/materials',
  image: m.hero.image,
  keywords: [
    'energy materials',
    'catalyst coated membranes',
    'gas diffusion electrodes',
    'gas diffusion layers',
    'fuel cell materials',
    'metal-air battery materials',
    'flow battery materials',
    'electrochemical catalysts',
  ],
});

export default function MaterialsPage() {
  return (
    <>
      <PageHero image={m.hero.image} label={m.hero.label}>
        <h1 className="section-title" style={{ fontSize: 'clamp(3rem,8vw,6rem)' }}>
          {m.hero.title} <span className="hl">Materials</span>
        </h1>
      </PageHero>

      {/* INTRO */}
      <section style={{ background: 'var(--surface2)', padding: '5rem 2rem' }}>
        <div className="container-sm">
          <p style={{ fontSize: '1.1rem', color: 'var(--gray)', lineHeight: 1.85, marginBottom: '1.5rem' }}>
            {m.intro1}
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--gray)', lineHeight: 1.85 }}>{m.intro2}</p>
        </div>
      </section>

      {/* CAPABILITIES / ONE-PAGER */}
      <section className="split-section">
        <div className="container">
          <div className="split-grid">
            <div className="split-image reveal">
              <img
                src={m.capabilities.image}
                alt="AluminAiry Energy Materials capabilities sheet"
                width={900}
                height={1165}
                loading="lazy"
              />
            </div>
            <div className="split-text reveal reveal-delay-1">
              <span className="section-label">{m.capabilities.label}</span>
              <h2 className="section-title">{m.capabilities.title}</h2>
              <p className="section-desc" style={{ marginBottom: '2rem' }}>
                {m.capabilities.desc}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
