import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found',
};

export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="page-hero-content">
        <span className="section-label">Error 404</span>
        <h1 className="section-title" style={{ fontSize: 'clamp(3rem,8vw,6rem)' }}>
          Page <span className="hl">Not Found</span>
        </h1>
        <p className="section-desc" style={{ margin: '1rem auto 2rem' }}>
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" className="btn btn-primary">
            Back Home
          </Link>
          <Link href="/news" className="btn btn-outline">
            View News
          </Link>
        </div>
      </div>
    </section>
  );
}
