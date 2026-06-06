import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-grid container">
        {/* Brand info */}
        <div className="footer-brand-section">
          <Link to="/" className="footer-brand">
            <img src={logoImg} alt="SudoTech Logo" className="footer-logo-img" />
          </Link>
          <p className="footer-tagline">
            Superuser & Digital Architecture
          </p>
          <div className="footer-motto">
            <span>INNOVATE</span>
            <span className="motto-divider">|</span>
            <span>CREATE</span>
            <span className="motto-divider">|</span>
            <span>TRANSFORM</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links-section">
          <h4 className="footer-header">// Explore</h4>
          <ul className="footer-links">
            <li>
              <Link to="/" className="footer-link">
                Home <ArrowUpRight size={12} className="link-arrow" />
              </Link>
            </li>
            <li>
              <Link to="/about" className="footer-link">
                About <ArrowUpRight size={12} className="link-arrow" />
              </Link>
            </li>
            <li>
              <Link to="/services" className="footer-link">
                Services <ArrowUpRight size={12} className="link-arrow" />
              </Link>
            </li>
            <li>
              <Link to="/contact" className="footer-link">
                Contact <ArrowUpRight size={12} className="link-arrow" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact info (Matching Business Card) */}
        <div className="footer-contact-section">
          <h4 className="footer-header">// Contact parameters</h4>
          <ul className="footer-contact-list">
            <li>
              <a href="tel:+254793896667" className="footer-contact-link">
                <span className="contact-icon-wrapper"><Phone size={12} /></span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>+254 793 896 667</span>
              </a>
            </li>
            <li>
              <a href="mailto:sudotech2026@gmail.com" className="footer-contact-link">
                <span className="contact-icon-wrapper"><Mail size={12} /></span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>sudotech2026@gmail.com</span>
              </a>
            </li>
            <li>
              <div className="footer-contact-item">
                <span className="contact-icon-wrapper"><MapPin size={12} /></span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>Kenya</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-container container">
          <p className="copyright">
            &copy; {currentYear} SUDOTECH. ALL RIGHTS RESERVED.
          </p>
          <p className="footer-closing">
            Let's build something <span className="highlight-text">amazing</span> together.
          </p>
        </div>
      </div>
    </footer>
  );
}
