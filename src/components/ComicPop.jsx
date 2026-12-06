import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export default function ComicPop({ text, color = '#FF0055', x, y, delay = 0 }) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none z-10 flex items-center gap-2 px-3 py-1.5 rounded-md backdrop-blur-md"
      style={{
        left: x,
        top: y,
        fontFamily: 'var(--font-mono)',
        fontSize: 'clamp(0.7rem, 1.5vw, 0.85rem)',
        color: '#FFFFFF',
        background: 'rgba(5, 7, 14, 0.75)',
        border: `1px solid ${color}60`,
        boxShadow: `0 0 20px ${color}30, inset 0 0 10px ${color}20`,
      }}
      initial={{ scale: 0.8, opacity: 0, y: 10 }}
      animate={{
        scale: [0.8, 1.05, 1, 1, 0.9],
        opacity: [0, 0.95, 0.95, 0.95, 0],
        y: [10, -2, 0, 0, -10],
      }}
      transition={{
        duration: 3.5,
        delay,
        repeat: Infinity,
        repeatDelay: 6,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Zap size={14} style={{ color }} className="animate-pulse shrink-0" />
      <span className="tracking-widest uppercase font-semibold text-[11px]" style={{ color }}>{text}</span>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
    </motion.div>
  );
}
