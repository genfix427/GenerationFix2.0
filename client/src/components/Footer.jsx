import { Link } from 'react-router-dom';
import { Instagram, Linkedin, MapPin } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-brand"><Logo light /><p>Clear strategy, memorable creative, and connected growth systems for ambitious businesses.</p><div className="socials"><a href="https://www.linkedin.com" aria-label="LinkedIn"><Linkedin /></a><a href="https://www.instagram.com" aria-label="Instagram"><Instagram /></a></div></div>
      <div><h3>Explore</h3><Link to="/services">Services</Link><Link to="/work">Our work</Link><Link to="/industries">Industries</Link><Link to="/pricing">Pricing</Link></div>
      <div><h3>Company</h3><Link to="/about">About</Link><Link to="/blog">Insights</Link><Link to="/contact">Contact</Link><Link to="/consultation">Consultation</Link></div>
      <div><h3>Miami focus</h3><p><MapPin /> Serving Miami and growth-minded teams nationwide.</p><Link to="/contact">Send us a message</Link></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} GenerationsFix. All rights reserved.</span><div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/cookies">Cookies</Link><Link to="/admin">Admin</Link></div></div>
  </footer>;
}
