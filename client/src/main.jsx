import React, { lazy, Suspense } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import './styles.css';
import Layout from './components/Layout';
import Home from './pages/Home';

const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const About = lazy(() => import('./pages/About'));
const Industries = lazy(() => import('./pages/Industries'));
const Work = lazy(() => import('./pages/Work'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const Consultation = lazy(() => import('./pages/Consultation'));
const Sitemap = lazy(() => import('./pages/Sitemap'));
const Legal = lazy(() => import('./pages/Legal'));
const NotFound = lazy(() => import('./pages/NotFound'));

const initialData = window.__INITIAL_DATA__ || {};
const initialPath = window.location.pathname.replace(/\/$/, '') || '/';
const app = <React.StrictMode><BrowserRouter><Suspense fallback={<div className="page-loader">Loading...</div>}><Routes>
  <Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="services" element={<Services />} />
    <Route path="services/:slug" element={<ServiceDetail />} />
    <Route path="about" element={<About />} />
    <Route path="industries" element={<Industries />} />
    <Route path="work" element={<Work />} />
    <Route path="pricing" element={<Pricing />} />
    <Route path="blog" element={<Blog initialPosts={initialPath === '/blog' ? initialData.posts : null} />} />
    <Route path="blog/:slug" element={<BlogDetail initialPost={initialPath.startsWith('/blog/') ? initialData.post : null} />} />
    <Route path="contact" element={<Contact />} />
    <Route path="consultation" element={<Consultation />} />
    <Route path="sitemap" element={<Sitemap />} />
    <Route path="privacy" element={<Legal type="privacy" />} />
    <Route path="terms" element={<Legal type="terms" />} />
    <Route path="cookies" element={<Legal type="cookies" />} />
    <Route path="*" element={<NotFound />} />
  </Route>
</Routes></Suspense><Toaster richColors position="top-right" /></BrowserRouter></React.StrictMode>;

const root = document.getElementById('root');
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
