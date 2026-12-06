/**
 * Site footer.
 * Brand note, navigation, availability reminder and an oversized wordmark.
 */

import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo className="footer-logo" />
            <p className="footer-note">
              Hand-embroidered Aari work, made one piece at a time in Pune,
              Maharashtra. Slow by design, kept for years.
            </p>
          </div>

          <nav aria-label="Explore">
            <h4 className="footer-heading">Explore</h4>
            <div className="footer-links">
              <Link to="/shop">Shop collections</Link>
              <Link to="/our-story">Our story</Link>
              <Link to="/our-work">Our work</Link>
              <Link to="/the-process">The process</Link>
            </div>
          </nav>

          <nav aria-label="Visit">
            <h4 className="footer-heading">Visit</h4>
            <div className="footer-links">
              <Link to="/contact">Start an enquiry</Link>
              <span>Pune, Maharashtra</span>
              <span>Pickup &amp; drop in Pune</span>
              <span>Made to order</span>
            </div>
          </nav>
        </div>

        <div className="footer-giant" aria-hidden="true">
          appu <em>aari</em>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Appu Aari Studio, Pune, Maharashtra,
            India.
          </p>
          <p>Handmade, never mass-made.</p>
        </div>
      </div>
    </footer>
  )
}
