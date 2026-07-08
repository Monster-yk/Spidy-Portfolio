import { motion } from 'framer-motion';

export default function SpiderLogo({ size = 40, className = '' }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
    >
      {/* Spider body */}
      <motion.ellipse
        cx="50" cy="42" rx="12" ry="16"
        fill="#E11D2E"
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.ellipse
        cx="50" cy="62" rx="16" ry="18"
        fill="#E11D2E"
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      />
      {/* Legs - Left */}
      <motion.path d="M38 40 Q20 20 8 15" stroke="#E11D2E" strokeWidth="2.5" fill="none" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.5 }} />
      <motion.path d="M36 48 Q15 38 5 35" stroke="#E11D2E" strokeWidth="2.5" fill="none" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.6 }} />
      <motion.path d="M35 58 Q15 60 5 65" stroke="#E11D2E" strokeWidth="2.5" fill="none" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.7 }} />
      <motion.path d="M38 68 Q22 80 10 90" stroke="#E11D2E" strokeWidth="2.5" fill="none" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.8 }} />
      {/* Legs - Right */}
      <motion.path d="M62 40 Q80 20 92 15" stroke="#E11D2E" strokeWidth="2.5" fill="none" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.5 }} />
      <motion.path d="M64 48 Q85 38 95 35" stroke="#E11D2E" strokeWidth="2.5" fill="none" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.6 }} />
      <motion.path d="M65 58 Q85 60 95 65" stroke="#E11D2E" strokeWidth="2.5" fill="none" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.7 }} />
      <motion.path d="M62 68 Q78 80 90 90" stroke="#E11D2E" strokeWidth="2.5" fill="none" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.8 }} />
    </motion.svg>
  );
}
