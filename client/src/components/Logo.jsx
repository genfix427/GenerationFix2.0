import { Link } from 'react-router-dom';

export default function Logo({ light = false }) {
  return <Link to="/" className="logo" aria-label="GenerationsFix home">
    <span className="logo-mark" aria-hidden="true"><i /><i /><i /></span>
    <span className={light ? 'text-white' : 'text-ink'}>Generations<span>Fix</span></span>
  </Link>;
}
