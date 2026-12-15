import { Link, useLocation } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  const { pathname } = useLocation();
  return <section className="error-page"><Seo title="Page not found" description="The requested page could not be found." path={pathname} noIndex /><div><span>404</span><h1>We can’t find that page.</h1><p>The address may have changed. Return to the homepage or use the main navigation to continue.</p><Link className="button" to="/">Return home</Link></div></section>;
}
