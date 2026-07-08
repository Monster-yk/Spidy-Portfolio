import { motion } from 'framer-motion';

export default function GlitchText({ text, className = '', as: Tag = 'h1', delay = 0 }) {
  return (
    <Tag className={`relative inline-block ${className}`} style={{ fontFamily: 'var(--font-bangers)' }}>
      <motion.span
        initial={{ opacity: 0, y: 40, skewX: -5 }}
        animate={{ opacity: 1, y: 0, skewX: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 inline-block"
      >
        {text}
      </motion.span>
      {/* Glitch layer - Red (stronger) */}
      <motion.span
        aria-hidden="true"
        className="absolute top-0 left-0 z-0 inline-block"
        style={{ color: '#FF2D44', opacity: 0, mixBlendMode: 'screen' }}
        animate={{
          opacity: [0, 0.8, 0, 0, 0.6, 0, 0.7, 0],
          x: [0, -4, 3, 0, -3, 2, -2, 0],
          y: [0, 2, -1, 0, 1, -2, 1, 0],
        }}
        transition={{
          duration: 2,
          delay: delay + 0.8,
          repeat: Infinity,
          repeatDelay: 3,
          ease: 'easeInOut',
        }}
      >
        {text}
      </motion.span>
      {/* Glitch layer - Blue (stronger) */}
      <motion.span
        aria-hidden="true"
        className="absolute top-0 left-0 z-0 inline-block"
        style={{ color: '#2563EB', opacity: 0, mixBlendMode: 'screen' }}
        animate={{
          opacity: [0, 0, 0.8, 0, 0, 0.6, 0, 0.7, 0],
          x: [0, 3, -3, 4, 0, -2, 3, -1, 0],
          y: [0, -2, 1, 0, -1, 2, 0, -1, 0],
        }}
        transition={{
          duration: 2,
          delay: delay + 0.9,
          repeat: Infinity,
          repeatDelay: 3,
          ease: 'easeInOut',
        }}
      >
        {text}
      </motion.span>
      {/* Glitch layer - Purple */}
      <motion.span
        aria-hidden="true"
        className="absolute top-0 left-0 z-0 inline-block"
        style={{ color: '#A855F7', opacity: 0, mixBlendMode: 'screen' }}
        animate={{
          opacity: [0, 0, 0, 0.5, 0, 0, 0, 0.4, 0],
          x: [0, 2, -2, 3, 0, -1, 2, -3, 0],
          y: [0, 1, -2, 0, 1, -1, 2, 0, 0],
        }}
        transition={{
          duration: 2,
          delay: delay + 1,
          repeat: Infinity,
          repeatDelay: 3.5,
          ease: 'easeInOut',
        }}
      >
        {text}
      </motion.span>
    </Tag>
  );
}
