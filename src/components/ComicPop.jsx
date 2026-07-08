import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function ComicPop({ text, color = '#E11D2E', x, y, delay = 0 }) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{
        left: x,
        top: y,
        fontFamily: 'var(--font-bangers)',
        fontSize: 'clamp(1rem, 3vw, 2rem)',
        color,
        textShadow: `0 0 20px ${color}80, 0 0 40px ${color}40`,
        zIndex: 5,
      }}
      initial={{ scale: 0, rotate: -20, opacity: 0 }}
      animate={{
        scale: [0, 1.4, 1],
        rotate: [-20, 8, 0],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 2.5,
        delay,
        repeat: Infinity,
        repeatDelay: 8,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {text}
    </motion.div>
  );
}
