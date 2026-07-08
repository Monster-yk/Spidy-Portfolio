import { motion } from 'framer-motion';
import { AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const pageVariants = {
  initial: {
    opacity: 0,
    scale: 0.95,
    filter: 'blur(10px)',
  },
  in: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
  },
  out: {
    opacity: 0,
    scale: 1.05,
    filter: 'blur(10px)',
  },
};

const pageTransition = {
  type: 'tween',
  ease: [0.22, 1, 0.36, 1],
  duration: 0.6,
};

export default function PageTransition({ children }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
        className="min-h-screen"
      >
        {/* Glitch overlay during transition */}
        <motion.div
          className="fixed inset-0 pointer-events-none z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.3, 0, 0.2, 0] }}
          transition={{ duration: 0.5, times: [0, 0.1, 0.2, 0.3, 0.5] }}
          style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(225,29,46,0.03) 2px, rgba(225,29,46,0.03) 4px)',
          }}
        />
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
