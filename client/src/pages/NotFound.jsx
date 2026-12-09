import { Link, useLocation } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  const { pathname } = useLocation();
  return <section className="error-page"><Seo title="Page not found" description="The requested page could not be found." path={pathname} noIndex /><div><span>404</span><h1>This page took a wrong turn.</h1><p>The link may have moved, but your next step is easy.</p><Link className="button" to="/">Return home</Link></div></section>;
}
