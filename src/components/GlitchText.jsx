import { motion } from 'framer-motion';

export default function GlitchText({ text, className = '', as: Tag = 'h1', delay = 0 }) {
  return (
    <Tag
      className={`relative inline-block font-extrabold tracking-tight ${className}`}
      style={{ fontFamily: 'var(--font-heading)' }}
    >
      <motion.span
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 inline-block drop-shadow-lg"
      >
        {text}
      </motion.span>
    </Tag>
  );
}

