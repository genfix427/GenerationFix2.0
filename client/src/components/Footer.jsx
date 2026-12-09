import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const adminUrl = import.meta.env.VITE_ADMIN_URL || (import.meta.env.DEV ? 'http://localhost:5174/admin/' : '/admin/');
  return <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-brand"><Logo light /><p>Clear strategy, memorable creative, and connected growth systems for ambitious businesses.</p><div className="socials"><a href="https://www.linkedin.com" aria-label="LinkedIn"><Linkedin /></a><a href="https://www.instagram.com" aria-label="Instagram"><Instagram /></a></div></div>
      <div><h3>Explore</h3><Link to="/services/">Services</Link><Link to="/work/">Our work</Link><Link to="/industries/">Industries</Link><Link to="/pricing/">Pricing</Link></div>
      <div><h3>Company</h3><Link to="/about/">About</Link><Link to="/blog/">Insights</Link><Link to="/contact/">Contact</Link><Link to="/consultation/">Consultation</Link></div>
      <div className="footer-contact"><h3>Miami studio</h3><p><MapPin /> 821 SW 2nd St #10,<br />Miami, FL 33130</p><a href="tel:+17865056525"><Phone /> +1 (786) 505-6525</a><a href="mailto:ruhan.syed@generationsfix.com"><Mail /> ruhan.syed@generationsfix.com</a><a href="mailto:genfix427@gmail.com"><Mail /> genfix427@gmail.com</a></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} GenerationsFix. All rights reserved.</span><div><Link to="/sitemap/">Sitemap</Link><Link to="/privacy/">Privacy</Link><Link to="/terms/">Terms</Link><Link to="/cookies/">Cookies</Link><a href={adminUrl}>Admin</a></div></div>
  </footer>;
}
