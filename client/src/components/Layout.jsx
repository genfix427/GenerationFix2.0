import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import MobileLeadBar from './MobileLeadBar';

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return <><a className="skip-link" href="#main-content">Skip to main content</a><Header /><main id="main-content"><Outlet /></main><Footer /><MobileLeadBar /></>;
}
