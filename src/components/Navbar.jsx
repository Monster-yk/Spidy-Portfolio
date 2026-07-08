import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { SpiderIcon } from './SpiderSymbols';
import { Home, Target, Handshake, Flame, Search } from 'lucide-react';

const navItems = [
  { label: 'HOME', path: '/', icon: <Home size={20} /> },
  { label: 'MISSIONS', path: '/recruiter', icon: <Target size={20} /> },
  { label: 'FRIEND', path: '/friend', icon: <Handshake size={20} /> },
  { label: 'CIRCLE', path: '/inner-circle', icon: <Flame size={20} /> },
  { label: 'STALKER', path: '/stalker', icon: <Search size={20} /> },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating spider button — bottom right */}
      <motion.button
        className="fixed bottom-6 right-6 z-[100] w-14 h-14 rounded-full flex items-center justify-center cursor-hover border-none"
        style={{
          background: isOpen
            ? 'linear-gradient(135deg, #FF3355, #C084FC)'
            : 'linear-gradient(135deg, #FF3355, #FF6680)',
          boxShadow: isOpen
            ? '0 0 40px rgba(255,51,85,0.4), 0 0 80px rgba(192,132,252,0.2)'
            : '0 0 30px rgba(255,51,85,0.3), 0 0 60px rgba(255,51,85,0.1)',
        }}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {isOpen ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <SpiderIcon size={24} color="white" />
        )}
      </motion.button>

      {/* Expanded nav menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-[90]"
              style={{ background: 'rgba(5,8,15,0.7)', backdropFilter: 'blur(8px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Nav items — floating from bottom right */}
            <motion.div
              className="fixed bottom-24 right-6 z-[95] flex flex-col-reverse gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {navItems.map((item, i) => {
                const isActive = location.pathname === item.path;
                return (
                  <motion.button
                    key={item.path}
                    onClick={() => handleNav(item.path)}
                    className="flex items-center gap-3 px-5 py-3 rounded-full cursor-hover border-none"
                    style={{
                      background: isActive
                        ? 'linear-gradient(135deg, rgba(255,51,85,0.2), rgba(192,132,252,0.1))'
                        : 'rgba(15,23,42,0.8)',
                      border: isActive ? '1px solid rgba(255,51,85,0.3)' : '1px solid rgba(255,255,255,0.06)',
                      backdropFilter: 'blur(16px)',
                      boxShadow: isActive ? '0 0 20px rgba(255,51,85,0.15)' : '0 4px 20px rgba(0,0,0,0.3)',
                    }}
                    initial={{ opacity: 0, x: 40, scale: 0.8 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 40, scale: 0.8 }}
                    transition={{ delay: i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ scale: 1.05, x: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span
                      className="text-[11px] tracking-[0.2em]"
                      style={{
                        fontFamily: 'var(--font-bangers)',
                        color: isActive ? '#FF3355' : '#8899AA',
                      }}
                    >
                      {item.label}
                    </span>
                    {isActive && (
                      <motion.div
                        className="w-1.5 h-1.5 rounded-full ml-1"
                        style={{ background: '#FF3355', boxShadow: '0 0 8px rgba(255,51,85,0.5)' }}
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Minimal top bar — just logo, very subtle */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 cursor-hover bg-transparent border-none"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <SpiderIcon size={28} color="#FF3355" />
          <span
            className="text-xl tracking-wider gradient-text-red"
            style={{ fontFamily: 'var(--font-bangers)' }}
          >
            DEV-VERSE
          </span>
        </motion.button>

        {/* Current location indicator */}
        <span
          className="text-[9px] tracking-[0.4em] uppercase"
          style={{ color: 'rgba(255,51,85,0.4)' }}
        >
          {navItems.find(n => n.path === location.pathname)?.label || ''}
        </span>
      </motion.div>
    </>
  );
}

