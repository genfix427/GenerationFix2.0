import { Link } from 'react-router-dom';
import { CalendarCheck, Phone } from 'lucide-react';

export default function MobileLeadBar() {
  return <aside className="mobile-lead-bar" aria-label="Quick contact actions">
    <a href="tel:+17865056525"><Phone aria-hidden="true" /> Call now</a>
    <Link to="/consultation/"><CalendarCheck aria-hidden="true" /> Free consultation</Link>
  </aside>;
}
