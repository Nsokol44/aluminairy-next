import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LightningOverlay from '../components/LightningOverlay';
import ScrollEffects from '../components/ScrollEffects';
import JsonLd from '../components/JsonLd';
import Analytics from '../components/Analytics';
import { SITE } from '../lib/seo';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'AluminAiry — Aluminum-Air Battery Technology | Clean Energy',
    template: '%s | AluminAiry',
  },
  description:
    "AluminAiry's non-flammable, fully-recyclable, zero-emission aluminum-air generator turns post-consumer aluminum into sustainable, uninterrupted clean energy.",
  applicationName: 'AluminAiry',
  keywords: [
    'aluminum-air battery',
    'aluminum air generator',
    'clean energy',
    'circular economy',
    'off-grid power',
    'recycled aluminum',
    'zero emission energy',
    'battery technology',
    'sustainable power',
    'EV range',
  ],
  authors: [{ name: 'AluminAiry' }],
  creator: 'AluminAiry',
  publisher: 'AluminAiry',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'AluminAiry — Aluminum-Air Battery Technology',
    description:
      'Turning overlooked aluminum waste into uninterrupted clean energy. Powering a sustainable future through innovation.',
    type: 'website',
    url: SITE.url,
    siteName: 'AluminAiry',
    images: [{ url: SITE.defaultOg, width: 1200, height: 630, alt: 'AluminAiry aluminum-air battery technology' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AluminAiry — Aluminum-Air Battery Technology',
    description: 'Turning overlooked aluminum waste into uninterrupted clean energy.',
    images: [SITE.defaultOg],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050a14',
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AluminAiry',
  url: SITE.url,
  logo: `${SITE.url}/images/logo.png`,
  description:
    "AluminAiry's non-flammable, fully-recyclable, zero-emission aluminum-air generator turns post-consumer aluminum into sustainable, uninterrupted clean energy.",
  email: 'bwashington@aluminairy.com',
};

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'AluminAiry',
  url: SITE.url,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={orgJsonLd} />
        <JsonLd data={siteJsonLd} />
        <LightningOverlay />
        <a className="screen-reader-text" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <ScrollEffects />
        <Analytics />
      </body>
    </html>
  );
}
