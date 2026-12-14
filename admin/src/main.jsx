import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AppErrorBoundary from './components/AppErrorBoundary';
import './styles.css';

const AdminLayout = lazy(() => import('./pages/AdminLayout'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Tasks = lazy(() => import('./pages/Tasks'));
const Team = lazy(() => import('./pages/Team'));
const Employees = lazy(() => import('./pages/Employees'));
const EmployeeDetail = lazy(() => import('./pages/EmployeeDetail'));
const WebsiteOverview = lazy(() => import('./pages/WebsiteOverview'));
const EnquiriesAdmin = lazy(() => import('./pages/EnquiriesAdmin'));
const ContactsAdmin = lazy(() => import('./pages/ContactsAdmin'));
const NewsletterAdmin = lazy(() => import('./pages/NewsletterAdmin'));
const ServicesAdmin = lazy(() => import('./pages/ServicesAdmin'));
const BlogAdmin = lazy(() => import('./pages/BlogAdmin'));
const ActivityAdmin = lazy(() => import('./pages/ActivityAdmin'));
const Notifications = lazy(() => import('./pages/Notifications'));
const routerBase = import.meta.env.BASE_URL === '/' ? '/' : import.meta.env.BASE_URL.replace(/\/$/, '');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><AppErrorBoundary><BrowserRouter basename={routerBase}><Suspense fallback={<div className="admin-boot">Loading GenerationsFix Admin…</div>}><Routes>
    <Route path="login" element={<AdminLogin />} />
    <Route element={<AdminLayout />}>
      <Route index element={<Dashboard />} />
      <Route path="projects" element={<Projects />} />
      <Route path="projects/:id" element={<ProjectDetail />} />
      <Route path="tasks" element={<Tasks />} />
      <Route path="team" element={<Team />} />
      <Route path="users" element={<Team />} />
      <Route path="employees" element={<Employees />} />
      <Route path="employees/:id" element={<EmployeeDetail />} />
      <Route path="website" element={<WebsiteOverview />} />
      <Route path="enquiries" element={<EnquiriesAdmin />} />
      <Route path="contacts" element={<ContactsAdmin />} />
      <Route path="newsletter" element={<NewsletterAdmin />} />
      <Route path="services" element={<ServicesAdmin />} />
      <Route path="blog" element={<BlogAdmin />} />
      <Route path="activity" element={<ActivityAdmin />} />
      <Route path="notifications" element={<Notifications />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></Suspense></BrowserRouter></AppErrorBoundary></React.StrictMode>
);
