import Link from 'next/link';
import { CONTACT, SOCIALS, NAV_ITEMS } from '@/shared/constants';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">

        <div className="footer-contact-area">
          <div className="footer-contact-card">
            <span className="footer-contact-label">NAIROBI OFFICE</span>
            <h4>Head Office</h4>
            <p>Muthaiga Business Centre, Nairobi</p>
            <Link href="/contact">View Office Details →</Link>
          </div>

          <div className="footer-contact-card">
            <span className="footer-contact-label">MOMBASA OFFICE</span>
            <h4>Mombasa Office</h4>
            <p>Mombasa, Kenya</p>
            <Link href="/contact">View Office Details →</Link>
          </div>

          <div className="footer-contact-card">
            <span className="footer-contact-label">PHONE</span>
            <h4>Talk To Our Team</h4>
            <p><a href={`tel:${CONTACT.phone1Raw}`}>{CONTACT.phone1}</a></p>
            <p><a href={`tel:${CONTACT.phone2Raw}`}>{CONTACT.phone2}</a></p>
            <p><a href={`tel:${CONTACT.phone3Raw}`}>{CONTACT.phone3Raw}</a></p>
          </div>

          <div className="footer-contact-card">
            <span className="footer-contact-label">EMAIL</span>
            <h4>Email Our Team</h4>
            <p><a href={`mailto:${CONTACT.email1}`}>{CONTACT.email1}</a></p>
            <p><a href={`mailto:${CONTACT.email2}`}>{CONTACT.email2}</a></p>
          </div>
        </div>

        <div className="footer-main">
          <div className="footer-company">
            <Link href="/" className="footer-logo-link">
              <img
                src="/images/logo.webp"
                alt="Great Lansba Realtors Logo"
                className="footer-logo"
              />
            </Link>
            <p className="footer-description">
              Great Lansba Realtors is a Kenyan real estate and property
              management company providing professional solutions for property
              owners, buyers, sellers and investors.
            </p>
            <p className="footer-tagline">
              PROFESSIONAL PROPERTY. STRATEGIC SOLUTIONS.
            </p>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul>
              {NAV_ITEMS.slice(0, 7).map(({ label, href }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h3>Our Services</h3>
            <ul>
              <li><Link href="/services">Real Estate Consultancy</Link></li>
              <li><Link href="/services">Property Valuation</Link></li>
              <li><Link href="/services">Property Sales &amp; Acquisition</Link></li>
              <li><Link href="/services">Land Transactions</Link></li>
              <li><Link href="/property-management">Property Management</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Property Categories</h3>
            <ul>
              <li><Link href="/property-category">Residential Properties</Link></li>
              <li><Link href="/property-category">Commercial Properties</Link></li>
              <li><Link href="/property-category">Land &amp; Plots</Link></li>
              <li><Link href="/property-category">Industrial Properties</Link></li>
              <li><Link href="/property-listings">View Available Properties</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>© 2026 Great Lansba Realtors. All Rights Reserved.</p>
          </div>

          <div className="footer-bottom-socials">
            <a
              href={SOCIALS.whatsapp}
              className="social-icon whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <i className="fa-brands fa-whatsapp"></i>
            </a>
            <a
              href={SOCIALS.facebook}
              className="social-icon facebook"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a
              href={SOCIALS.instagram}
              className="social-icon instagram"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a
              href={SOCIALS.tiktok}
              className="social-icon tiktok"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
            >
              <i className="fa-brands fa-tiktok"></i>
            </a>
            <a
              href={SOCIALS.linkedin}
              className="social-icon linkedin"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}