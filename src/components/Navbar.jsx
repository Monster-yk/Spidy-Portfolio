import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { SpiderIcon } from './SpiderSymbols';
import {
  Download,
  Menu,
  X,
  ChevronDown,
  Film,
  Tv,
  BookOpen,
} from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [entertainmentOpen, setEntertainmentOpen] = useState(false);
  const [mobileEntOpen, setMobileEntOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setEntertainmentOpen(false);
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setEntertainmentOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Experience', path: '/experience' },
    { label: 'Projects', path: '/projects' },
    { label: 'Skills', path: '/skills' },
    { label: 'Resume', path: '/resume' },
  ];

  const entLinks = [
    { label: 'Movies', path: '/entertainment/movies', icon: <Film size={15} className="text-[#DF1F2D]" /> },
    { label: 'Series & Anime', path: '/entertainment/series', icon: <Tv size={15} className="text-[#447BBE]" /> },
    { label: 'Books', path: '/entertainment/books', icon: <BookOpen size={15} className="text-[#DF1F2D]" /> },
  ];

  const isEntActive = location.pathname.startsWith('/entertainment');

  return (
    <header className="sticky top-0 z-50 w-full bg-[#06080F] border-b border-[#447BBE]/20 shadow-lg shadow-black/90">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Left: Cyber Spider Badge + Logo */}
        <Link to="/" className="flex items-center gap-3 no-underline group shrink-0">
          <div
            className="w-9 h-9 flex items-center justify-center bg-[#DF1F2D]/10 border border-[#DF1F2D]/40 transition-transform group-hover:scale-105"
            style={{
              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            }}
          >
            <SpiderIcon size={18} color="#DF1F2D" />
          </div>
          <span className="text-base font-bold text-white tracking-tight font-heading">
            Yuvraj<span className="text-[#DF1F2D]">.</span>
          </span>
        </Link>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs font-medium tracking-wide transition-colors no-underline relative py-1 ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#DF1F2D] rounded-full shadow-[0_0_8px_#DF1F2D]"
                  />
                )}
              </Link>
            );
          })}

          {/* Entertainment Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setEntertainmentOpen(!entertainmentOpen)}
              className={`text-xs font-medium tracking-wide transition-colors flex items-center gap-1.5 bg-transparent border-none cursor-hover py-1 ${
                isEntActive
                  ? 'text-white font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span>Entertainment</span>
              <ChevronDown
                size={13}
                className={`transition-transform duration-200 ${entertainmentOpen ? 'rotate-180' : ''}`}
              />
              {isEntActive && (
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#DF1F2D] rounded-full shadow-[0_0_8px_#DF1F2D]" />
              )}
            </button>

            <AnimatePresence>
              {entertainmentOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 mt-2 w-48 p-1.5 rounded-xl bg-[#0A0E1A] border border-[#447BBE]/30 shadow-2xl z-50"
                >
                  {entLinks.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-mono transition-colors no-underline ${
                        location.pathname === item.path
                          ? 'bg-[#DF1F2D]/15 text-white font-bold'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Contact Link */}
          <Link
            to="/contact"
            className={`text-xs font-medium tracking-wide transition-colors no-underline relative py-1 ${
              location.pathname === '/contact'
                ? 'text-white font-semibold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Contact</span>
            {location.pathname === '/contact' && (
              <motion.div
                layoutId="navbar-indicator"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#DF1F2D] rounded-full shadow-[0_0_8px_#DF1F2D]"
              />
            )}
          </Link>
        </nav>

        {/* Right: Resume CTA Button matching mockup */}
        <div className="hidden lg:flex items-center">
          <Link
            to="/resume"
            className="px-4 py-1.5 rounded-full text-xs font-semibold text-white border border-[#DF1F2D]/60 bg-[#DF1F2D]/10 hover:bg-[#DF1F2D]/20 transition-all flex items-center gap-1.5 no-underline shadow-[0_0_12px_rgba(223,31,45,0.25)] hover:shadow-[0_0_18px_rgba(223,31,45,0.45)] hover:scale-105"
          >
            <Download size={13} className="text-[#DF1F2D]" />
            <span>Resume</span>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-lg text-slate-300 bg-white/5 border border-white/10 cursor-hover"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-[#0A0E1A] border-b border-[#447BBE]/20 px-5 py-4 space-y-1"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-lg text-xs font-medium no-underline ${
                  location.pathname === link.path
                    ? 'bg-[#DF1F2D]/15 text-white font-bold border border-[#DF1F2D]/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-2 border-t border-slate-800">
              <button
                onClick={() => setMobileEntOpen(!mobileEntOpen)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-300 bg-transparent border-none cursor-hover"
              >
                <span>Entertainment</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${mobileEntOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileEntOpen && (
                <div className="pl-4 space-y-1 mt-1">
                  {entLinks.map((sub) => (
                    <Link
                      key={sub.path}
                      to={sub.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs no-underline ${
                        location.pathname === sub.path
                          ? 'bg-[#DF1F2D]/15 text-white font-bold'
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {sub.icon} {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-lg text-xs font-medium no-underline ${
                location.pathname === '/contact'
                  ? 'bg-[#DF1F2D]/15 text-white font-bold'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Contact
            </Link>

            <Link
              to="/resume"
              onClick={() => setIsOpen(false)}
              className="block mt-2 py-2.5 rounded-lg text-xs font-bold text-center text-white border border-[#DF1F2D]/60 bg-[#DF1F2D]/15 no-underline shadow-[0_0_12px_rgba(223,31,45,0.3)]"
            >
              Resume
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
