import { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

export default function ProfileCard({ title, label, description, icon, color, index = 0, delay = 0, onClick }) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), { stiffness: 300, damping: 25 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-8, 8]), { stiffness: 300, damping: 25 });

  const handleMouse = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const themes = {
    red: {
      accent: '#FF2D44', bg: 'rgba(255,45,68,0.06)', hoverBg: 'rgba(255,45,68,0.12)',
      border: 'rgba(255,45,68,0.12)', hoverBorder: 'rgba(255,45,68,0.35)',
      glow: '0 0 40px rgba(255,45,68,0.15), 0 20px 60px rgba(0,0,0,0.4)',
      stripe: 'linear-gradient(90deg, #FF2D44, #FF6B7A)', num: '01',
    },
    blue: {
      accent: '#3B8BFF', bg: 'rgba(59,139,255,0.06)', hoverBg: 'rgba(59,139,255,0.12)',
      border: 'rgba(59,139,255,0.12)', hoverBorder: 'rgba(59,139,255,0.35)',
      glow: '0 0 40px rgba(59,139,255,0.15), 0 20px 60px rgba(0,0,0,0.4)',
      stripe: 'linear-gradient(90deg, #3B8BFF, #60A5FA)', num: '02',
    },
    purple: {
      accent: '#C084FC', bg: 'rgba(192,132,252,0.06)', hoverBg: 'rgba(192,132,252,0.12)',
      border: 'rgba(192,132,252,0.12)', hoverBorder: 'rgba(192,132,252,0.35)',
      glow: '0 0 40px rgba(192,132,252,0.15), 0 20px 60px rgba(0,0,0,0.4)',
      stripe: 'linear-gradient(90deg, #A855F7, #C084FC)', num: '03',
    },
    yellow: {
      accent: '#FFD400', bg: 'rgba(255,212,0,0.06)', hoverBg: 'rgba(255,212,0,0.12)',
      border: 'rgba(255,212,0,0.12)', hoverBorder: 'rgba(255,212,0,0.35)',
      glow: '0 0 40px rgba(255,212,0,0.15), 0 20px 60px rgba(0,0,0,0.4)',
      stripe: 'linear-gradient(90deg, #FFD400, #FFE44D)', num: '04',
    },
  };

  const t = themes[color] || themes.red;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouse}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { x.set(0.5); y.set(0.5); setHovered(false); }}
      onClick={onClick}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.97 }}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className="relative cursor-hover group"
    >
      <motion.div
        className="relative rounded-2xl overflow-hidden h-full"
        animate={{ boxShadow: hovered ? t.glow : '0 2px 20px rgba(0,0,0,0.15)' }}
        transition={{ duration: 0.4 }}
        style={{
          background: hovered ? t.hoverBg : t.bg,
          border: `1px solid ${hovered ? t.hoverBorder : t.border}`,
        }}
      >
        {/* Animated top stripe */}
        <motion.div
          className="absolute top-0 left-0 h-[3px]"
          style={{ background: t.stripe }}
          animate={{ width: hovered ? '100%' : '25%' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Ghost number */}
        <div
          className="absolute -right-3 -top-6 text-[9rem] leading-none pointer-events-none select-none opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700"
          style={{ fontFamily: 'var(--font-bangers)', color: t.accent }}
        >
          {t.num}
        </div>

        {/* Content */}
        <div className="relative z-10 p-7 sm:p-8 flex flex-col h-full">
          {/* Header row */}
          <div className="flex items-start justify-between mb-5">
            <motion.div
              className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
              style={{ background: `${t.accent}12`, border: `1px solid ${t.accent}20` }}
              animate={hovered ? { scale: [1, 1.15, 1] } : {}}
              transition={{ duration: 0.6 }}
            >
              {icon}
            </motion.div>
            <motion.span
              className="text-[9px] tracking-[0.25em] px-3 py-1.5 rounded-full uppercase"
              style={{ background: `${t.accent}10`, color: t.accent, border: `1px solid ${t.accent}20` }}
              animate={hovered ? { scale: 1.05 } : { scale: 1 }}
            >
              {label}
            </motion.span>
          </div>

          {/* Title */}
          <h3
            className="text-2xl sm:text-3xl mb-2 transition-colors duration-300"
            style={{ fontFamily: 'var(--font-bangers)', letterSpacing: '0.04em', color: hovered ? t.accent : '#fff' }}
          >
            {title}
          </h3>

          {/* Divider */}
          <motion.div
            className="h-[1px] mb-4"
            animate={{ width: hovered ? '50%' : '20%' }}
            style={{ background: `linear-gradient(90deg, ${t.accent}, transparent)` }}
            transition={{ duration: 0.4 }}
          />

          {/* Description */}
          <p className="text-[13px] text-gray-400 leading-relaxed mb-auto">{description}</p>

          {/* Action row */}
          <motion.div
            className="flex items-center gap-3 mt-5 text-[10px] tracking-[0.25em] uppercase"
            animate={{ opacity: hovered ? 1 : 0.15, color: hovered ? t.accent : '#ffffff' }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="h-[1px]"
              style={{ background: t.accent }}
              animate={{ width: hovered ? 24 : 0 }}
              transition={{ duration: 0.4 }}
            />
            Enter Universe
            <motion.span animate={{ x: hovered ? [0, 5, 0] : 0 }} transition={{ duration: 1.2, repeat: Infinity }}>→</motion.span>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

