import React from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import MethodPage from './pages/MethodPage';
import VisionPage from './pages/VisionPage';
import TeamPage from './pages/TeamPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import PortfolioPage from './pages/PortfolioPage';
import TrainingPage from './pages/TrainingPage';
import TrainingTrackPage from './pages/TrainingTrackPage';
import RegistrationPage from './pages/RegistrationPage';
import ContactPage from './pages/ContactPage';
import AdminLoginPage from './admin/AdminLoginPage';
import AdminDashboardPage from './admin/AdminDashboardPage';

function DynamicSlugOrPhpRedirect() {
  const { slug } = useParams();
  if (slug && slug.endsWith('.php')) {
    const clean = slug.slice(0, -4);
    if (clean === 'index') return <Navigate to="/" replace />;
    return <Navigate to={`/${clean}`} replace />;
  }
  return <ServiceDetailPage />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/method" element={<MethodPage />} />
      <Route path="/vision" element={<VisionPage />} />
      <Route path="/team" element={<TeamPage />} />

      <Route path="/services" element={<ServicesPage />} />
      <Route path="/services/:slug" element={<ServiceDetailPage />} />

      <Route path="/portfolio" element={<PortfolioPage />} />

      <Route path="/training" element={<TrainingPage />} />
      <Route path="/tracks/:slug" element={<TrainingTrackPage />} />
      <Route path="/tweb" element={<TrainingTrackPage fixedSlug="tweb" />} />
      <Route path="/tseo" element={<TrainingTrackPage fixedSlug="tseo" />} />
      <Route path="/tsoft" element={<TrainingTrackPage fixedSlug="tsoft" />} />

      <Route path="/reg" element={<RegistrationPage />} />
      <Route path="/contact" element={<ContactPage />} />

      <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin/dashboard" element={<AdminDashboardPage />} />

      <Route path="/:slug" element={<DynamicSlugOrPhpRedirect />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
