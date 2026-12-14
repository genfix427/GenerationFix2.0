import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const adminUrl = import.meta.env.VITE_ADMIN_URL || (import.meta.env.DEV ? 'http://localhost:5174/admin/' : '/admin/');
  return <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-brand"><Logo light /><p>Miami-based digital strategy, creative, media, and technology for businesses ready to grow with clarity.</p><span className="footer-local">Serving Miami-Dade, South Florida, and ambitious teams across the USA.</span></div>
      <nav aria-label="Company links"><h3>Explore</h3><Link to="/">Home</Link><Link to="/about/">About Us</Link><Link to="/services/">All Services</Link><Link to="/contact/">Contact</Link></nav>
      <nav aria-label="Service links"><h3>Services</h3><Link to="/services/seo/">SEO</Link><Link to="/services/website-development/">Website Development</Link><Link to="/services/ppc/">PPC</Link><Link to="/services/social-media-marketing/">Social Media Marketing</Link><Link to="/services/email-marketing/">Email Marketing</Link></nav>
      <div className="footer-contact"><h3>Miami studio</h3><p className="contact-row"><MapPin /><span>915 NW 1st Avenue T604,<br />Miami, FL 33136</span></p><a className="contact-row" href="tel:+17865056525"><Phone /><span>+1 (786) 505-6525</span></a><a className="contact-row" href="mailto:support@generationsfix.com"><Mail /><span>support@generationsfix.com</span></a></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} GenerationsFix. All rights reserved.</span><div><Link to="/sitemap/">Sitemap</Link><Link to="/privacy/">Privacy</Link><Link to="/terms/">Terms</Link><Link to="/cookies/">Cookies</Link><a href={adminUrl}>Admin</a></div></div>
  </footer>;
}
