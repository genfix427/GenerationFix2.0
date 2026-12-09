import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const nav = [['Services', '/services/'], ['How we work', '/work/'], ['Industries', '/industries/'], ['About', '/about/'], ['Insights', '/blog/']];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const fn = () => setScrolled(scrollY > 20); addEventListener('scroll', fn); return () => removeEventListener('scroll', fn); }, []);
  return <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
    <div className="container nav-wrap">
      <Logo />
      <nav className="desktop-nav" aria-label="Primary navigation">
        {nav.map(([label, path]) => <NavLink key={path} to={path}>{label}</NavLink>)}
      </nav>
      <div className="nav-actions">
        <a className="phone-link" href="tel:+17865056525">+1 (786) 505-6525</a>
        <Link className="button button-sm" to="/consultation/">Free consultation</Link>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
    </div>
    {open && <nav className="mobile-nav" aria-label="Mobile navigation">
      {nav.map(([label, path]) => <NavLink key={path} onClick={() => setOpen(false)} to={path}>{label}</NavLink>)}
      <NavLink onClick={() => setOpen(false)} to="/pricing/">Pricing</NavLink>
      <NavLink onClick={() => setOpen(false)} to="/contact/">Contact</NavLink>
      <a className="mobile-nav-phone" href="tel:+17865056525">Call +1 (786) 505-6525</a>
    </nav>}
  </header>;
}
