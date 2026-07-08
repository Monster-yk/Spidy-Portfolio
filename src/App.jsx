import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import ParticleField from './components/ParticleField';
import CustomCursor from './components/CustomCursor';
import HeroSection from './pages/HeroSection';
import RecruiterPage from './pages/RecruiterPage';
import FriendPage from './pages/FriendPage';
import InnerCirclePage from './pages/InnerCirclePage';
import StalkerPage from './pages/StalkerPage';
import PageTransition from './components/PageTransition';
import { CornerWebs, BackgroundSpiderLogo, DanglingSpider } from './components/SpiderSymbols';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<HeroSection />} />
          <Route path="/recruiter" element={<RecruiterPage />} />
          <Route path="/friend" element={<FriendPage />} />
          <Route path="/inner-circle" element={<InnerCirclePage />} />
          <Route path="/stalker" element={<StalkerPage />} />
        </Routes>
      </PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Custom cursor */}
      <CustomCursor />

      {/* Background layers */}
      <div className="bg-mesh" />
      <div className="halftone-overlay" />
      <div className="scan-line" />
      <ParticleField />
      
      {/* Spider-Verse Thematics */}
      <BackgroundSpiderLogo />
      <CornerWebs />
      <DanglingSpider />

      {/* Navigation */}
      <Navbar />

      {/* Animated page content */}
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
