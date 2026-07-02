import ContactForm from '../../components/ContactForm';
import { contact as c } from '../../lib/content';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: 'Contact Us',
  description:
    'Get in touch with AluminAiry to invest, partner, recycle aluminum, or learn more about aluminum-air clean energy technology.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      {/* HERO (no background image, matches original) */}
      <section className="page-hero">
        <div className="page-hero-content">
          <span className="section-label">{c.heroLabel}</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(3rem,7vw,5rem)' }}>
            {c.heroTitle} <span className="hl">Us</span>
          </h1>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info reveal">
              <span className="section-label">{c.label}</span>
              <h2 className="section-title">{c.title}</h2>
              <p className="section-desc" style={{ marginBottom: '2rem' }}>{c.desc}</p>
              <p className="section-desc">
                <strong style={{ color: 'var(--white)' }}>Email:</strong>{' '}
                <a href={`mailto:${c.email}`} style={{ color: 'var(--blue-lt)' }}>
                  {c.email}
                </a>
              </p>
            </div>

            <div className="contact-form-wrapper reveal reveal-delay-1">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
