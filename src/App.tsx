import React from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { VideoPlayerProvider } from './components/VideoPlayerModal';
import { AboutPage } from './pages/AboutPage';
import { AiSeoPage } from './pages/AiSeoPage';
import { AuditPage } from './pages/AuditPage';
import { FilmPrHubPage } from './pages/FilmPrHubPage';
import { FilmPrServicePage } from './pages/FilmPrServicePage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { RufusCosmoLabPage } from './pages/RufusCosmoLabPage';
import { StorefrontPage } from './pages/StorefrontPage';
import { VideoStudioPage } from './pages/VideoStudioPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <VideoPlayerProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services/ai-seo" element={<AiSeoPage />} />
              <Route path="/services/storefront" element={<StorefrontPage />} />
              <Route path="/services/3d-video" element={<VideoStudioPage />} />
              <Route path="/services/film-pr" element={<FilmPrServicePage />} />
              <Route path="/rufus-cosmo-lab" element={<RufusCosmoLabPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/film-pr" element={<FilmPrHubPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/audit" element={<AuditPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </VideoPlayerProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
