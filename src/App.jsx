import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import ParticleField from './components/ParticleField';
import CustomCursor from './components/CustomCursor';
import HomePage from './pages/HomePage';
import ExperiencePage from './pages/ExperiencePage';
import ProjectsPage from './pages/ProjectsPage';
import SkillsPage from './pages/SkillsPage';
import ResumePage from './pages/ResumePage';
import ContactPage from './pages/ContactPage';
import MoviesPage from './pages/entertainment/MoviesPage';
import SeriesPage from './pages/entertainment/SeriesPage';
import BooksPage from './pages/entertainment/BooksPage';
import { CornerWebs, BackgroundSpiderLogo } from './components/SpiderSymbols';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Auto scroll to top on page change */}
      <ScrollToTop />

      {/* Smooth high-visibility Spider-Verse Custom Cursor */}
      <CustomCursor />

      {/* Ambient background mesh & particles */}
      <div className="bg-mesh" />
      <ParticleField />
      
      {/* Background aesthetics */}
      <BackgroundSpiderLogo />
      <CornerWebs />

      {/* Task Bar / Header Navigation */}
      <Navbar />

      {/* Distinct Dedicated Pages */}
      <main className="relative z-10">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/contact" element={<ContactPage />} />
          
          {/* Entertainment Pages */}
          <Route path="/entertainment/movies" element={<MoviesPage />} />
          <Route path="/entertainment/series" element={<SeriesPage />} />
          <Route path="/entertainment/books" element={<BooksPage />} />

          {/* Catch-all fallback */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
