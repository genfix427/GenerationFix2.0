import React from 'react';
import { renderToString } from 'react-dom/server';
import { Route, Routes, StaticRouter } from 'react-router-dom';
import { Toaster } from 'sonner';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import About from './pages/About';
import Industries from './pages/Industries';
import Work from './pages/Work';
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Contact from './pages/Contact';
import Consultation from './pages/Consultation';
import Sitemap from './pages/Sitemap';
import Legal from './pages/Legal';
import NotFound from './pages/NotFound';

export function render(url, initialData = {}) {
  return renderToString(<React.StrictMode><StaticRouter location={url}><Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="services" element={<Services />} />
      <Route path="services/:slug" element={<ServiceDetail />} />
      <Route path="about" element={<About />} />
      <Route path="industries" element={<Industries />} />
      <Route path="work" element={<Work />} />
      <Route path="pricing" element={<Pricing />} />
      <Route path="blog" element={<Blog initialPosts={initialData.posts || []} />} />
      <Route path="blog/:slug" element={<BlogDetail initialPost={initialData.post || null} />} />
      <Route path="contact" element={<Contact />} />
      <Route path="consultation" element={<Consultation />} />
      <Route path="sitemap" element={<Sitemap />} />
      <Route path="privacy" element={<Legal type="privacy" />} />
      <Route path="terms" element={<Legal type="terms" />} />
      <Route path="cookies" element={<Legal type="cookies" />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes><Toaster richColors position="top-right" /></StaticRouter></React.StrictMode>);
}
