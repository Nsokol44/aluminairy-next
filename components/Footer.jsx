import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="site-footer" role="contentinfo">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="logo-text">AluminAiry</span>
          <p>
            Turning overlooked aluminum waste into uninterrupted clean energy. Powering a
            sustainable future through innovation.
          </p>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link href="/mission">Our Mission</Link></li>
            <li><Link href="/technology">Technology</Link></li>
            <li><Link href="/solutions">Solutions</Link></li>
            <li><Link href="/materials">Materials</Link></li>
            <li><Link href="/investors">Investors</Link></li>
            <li><Link href="/news">News</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Technology</h4>
          <ul>
            <li><Link href="/technology#how-it-works">How It Works</Link></li>
            <li><Link href="/technology#applications">Applications</Link></li>
            <li><Link href="/technology#recycle">Recycle With Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Connect</h4>
          <ul>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/investors">Invest</Link></li>
            <li><a href="mailto:bwashington@aluminairy.com">bwashington@aluminairy.com</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} AluminAiry. All rights reserved.</p>
        <p>Aluminum-Air Battery Technology • Clean Energy • Circular Economy</p>
      </div>
    </footer>
  );
}
