import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const adminUrl = import.meta.env.VITE_ADMIN_URL || (import.meta.env.DEV ? 'http://localhost:5174/admin/' : '/admin/');
  return <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-brand"><Logo light /><p>Miami-based digital strategy, creative, media, and technology for businesses ready to grow with clarity.</p><span className="footer-local">Serving Miami-Dade, South Florida, and ambitious teams across the USA.</span></div>
      <div><h3>Explore</h3><Link to="/services/">Services</Link><Link to="/work/">How we work</Link><Link to="/industries/">Industries</Link><Link to="/pricing/">Engagements</Link></div>
      <div><h3>Company</h3><Link to="/about/">About</Link><Link to="/blog/">Insights</Link><Link to="/contact/">Contact</Link><Link to="/consultation/">Consultation</Link></div>
      <div className="footer-contact"><h3>Miami studio</h3><p className="contact-row"><MapPin /><span>821 SW 2nd St #10,<br />Miami, FL 33130</span></p><a className="contact-row" href="tel:+17865056525"><Phone /><span>+1 (786) 505-6525</span></a><a className="contact-row" href="mailto:genfix427@gmail.com"><Mail /><span>genfix427@gmail.com</span></a></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} GenerationsFix. All rights reserved.</span><div><Link to="/sitemap/">Sitemap</Link><Link to="/privacy/">Privacy</Link><Link to="/terms/">Terms</Link><Link to="/cookies/">Cookies</Link><a href={adminUrl}>Admin</a></div></div>
  </footer>;
}
