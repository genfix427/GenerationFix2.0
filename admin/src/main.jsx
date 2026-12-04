import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './styles.css';

const AdminLayout = lazy(() => import('./pages/AdminLayout'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const EnquiriesAdmin = lazy(() => import('./pages/EnquiriesAdmin'));
const ServicesAdmin = lazy(() => import('./pages/ServicesAdmin'));

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter basename="/admin"><Suspense fallback={<div className="admin-boot">Loading GenerationsFix Admin…</div>}><Routes>
    <Route path="login" element={<AdminLogin />} />
    <Route element={<AdminLayout />}><Route index element={<Dashboard />} /><Route path="enquiries" element={<EnquiriesAdmin />} /><Route path="services" element={<ServicesAdmin />} /></Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></Suspense></BrowserRouter></React.StrictMode>
);
