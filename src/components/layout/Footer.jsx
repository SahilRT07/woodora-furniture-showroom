import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { showroomInfo } from '../../data/siteContent';
import { CATEGORIES } from '../../data/products';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        {/* Brand Column */}
        <div className="footer__brand-col">
          <Link to="/" className="footer__logo">
            <span className="footer__monogram" aria-hidden="true">
              W
            </span>
            <div>
              <span className="footer__wordmark">{showroomInfo.brandName}</span>
              <span className="footer__submark">Premium Furniture Showroom</span>
            </div>
          </Link>
          <p className="footer__tagline">{showroomInfo.tagline}</p>
          <p className="footer__demo-badge">{showroomInfo.demoNotice}</p>
        </div>

        {/* Navigation Column */}
        <div className="footer__col">
          <h3 className="footer__heading">Showroom</h3>
          <ul className="footer__links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/collections">All Collections</Link>
            </li>
            <li>
              <Link to="/custom-furniture">Custom Furniture</Link>
            </li>
            <li>
              <Link to="/gallery">Room Inspiration</Link>
            </li>
            <li>
              <Link to="/about">About WOODORA</Link>
            </li>
            <li>
              <Link to="/faq">FAQ & Care</Link>
            </li>
            <li>
              <Link to="/contact">Contact Showroom</Link>
            </li>
          </ul>
        </div>

        {/* Categories Column */}
        <div className="footer__col">
          <h3 className="footer__heading">Categories</h3>
          <ul className="footer__links">
            {CATEGORIES.map((category) => (
              <li key={category}>
                <Link to={`/collections?category=${encodeURIComponent(category)}`}>
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Column */}
        <div className="footer__col">
          <h3 className="footer__heading">Visit & Inquire</h3>
          <ul className="footer__contact-list">
            <li>
              <MapPin size={16} className="footer__icon" aria-hidden="true" />
              <span>
                {showroomInfo.addressLine1}
                <br />
                {showroomInfo.addressLine2}
              </span>
            </li>
            <li>
              <Phone size={16} className="footer__icon" aria-hidden="true" />
              <span>{showroomInfo.phoneDisplay}</span>
            </li>
            <li>
              <Mail size={16} className="footer__icon" aria-hidden="true" />
              <span>{showroomInfo.emailDisplay}</span>
            </li>
            <li>
              <Clock size={16} className="footer__icon" aria-hidden="true" />
              <span>
                Tue–Sat: 10:30 AM – 8:00 PM
                <br />
                Sun: 11:00 AM – 6:30 PM
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {currentYear} WOODORA Showroom Demo. Frontend showcase for demonstration purposes.</p>
          <p>Prices shown in INR (₹) are indicative demo figures.</p>
        </div>
      </div>
    </footer>
  );
}
