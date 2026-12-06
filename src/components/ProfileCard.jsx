import { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

export default function ProfileCard({ title, label, description, icon, color, delay = 0, onClick }) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [7, -7]), { stiffness: 350, damping: 25 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-7, 7]), { stiffness: 350, damping: 25 });

  const handleMouse = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const themes = {
    red: {
      accent: '#FF0055',
      subAccent: '#FF5577',
      bg: 'rgba(255, 0, 85, 0.04)',
      hoverBg: 'rgba(255, 0, 85, 0.1)',
      border: 'rgba(255, 0, 85, 0.18)',
      hoverBorder: 'rgba(255, 0, 85, 0.6)',
      glow: '0 0 50px rgba(255, 0, 85, 0.25), 0 20px 60px rgba(0, 0, 0, 0.6)',
      stripe: 'linear-gradient(90deg, #FF0055, #00F0FF)',
      dimension: 'EARTH-1610',
      tag: 'MISSION PROTOCOL',
      num: '01',
    },
    blue: {
      accent: '#00F0FF',
      subAccent: '#5CB8FF',
      bg: 'rgba(0, 240, 255, 0.04)',
      hoverBg: 'rgba(0, 240, 255, 0.1)',
      border: 'rgba(0, 240, 255, 0.18)',
      hoverBorder: 'rgba(0, 240, 255, 0.6)',
      glow: '0 0 50px rgba(0, 240, 255, 0.25), 0 20px 60px rgba(0, 0, 0, 0.6)',
      stripe: 'linear-gradient(90deg, #00F0FF, #0070F3)',
      dimension: 'EARTH-65',
      tag: 'SOCIAL LINK',
      num: '02',
    },
    purple: {
      accent: '#9900FF',
      subAccent: '#C084FC',
      bg: 'rgba(153, 0, 255, 0.04)',
      hoverBg: 'rgba(153, 0, 255, 0.1)',
      border: 'rgba(153, 0, 255, 0.18)',
      hoverBorder: 'rgba(153, 0, 255, 0.6)',
      glow: '0 0 50px rgba(153, 0, 255, 0.25), 0 20px 60px rgba(0, 0, 0, 0.6)',
      stripe: 'linear-gradient(90deg, #9900FF, #FF0055)',
      dimension: 'EARTH-42',
      tag: 'ENCRYPTED COMMS',
      num: '03',
    },
    yellow: {
      accent: '#FFE600',
      subAccent: '#FFAA00',
      bg: 'rgba(255, 230, 0, 0.04)',
      hoverBg: 'rgba(255, 230, 0, 0.1)',
      border: 'rgba(255, 230, 0, 0.18)',
      hoverBorder: 'rgba(255, 230, 0, 0.6)',
      glow: '0 0 50px rgba(255, 230, 0, 0.25), 0 20px 60px rgba(0, 0, 0, 0.6)',
      stripe: 'linear-gradient(90deg, #FFE600, #FF0055)',
      dimension: 'EARTH-2099',
      tag: 'SPIDER-SOCIETY INTEL',
      num: '04',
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
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.98 }}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className="relative cursor-hover group h-full"
    >
      <motion.div
        className="relative rounded-2xl overflow-hidden h-full flex flex-col backdrop-blur-xl"
        animate={{ boxShadow: hovered ? t.glow : '0 4px 24px rgba(0,0,0,0.3)' }}
        transition={{ duration: 0.4 }}
        style={{
          background: hovered ? t.hoverBg : t.bg,
          border: `1px solid ${hovered ? t.hoverBorder : t.border}`,
        }}
      >
        {/* Animated top stripe */}
        <motion.div
          className="absolute top-0 left-0 h-[2px]"
          style={{ background: t.stripe }}
          animate={{ width: hovered ? '100%' : '30%' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Dimension badge in corner */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: t.accent }} />
          <span className="text-[10px] tracking-widest font-mono uppercase" style={{ color: t.accent }}>
            {t.dimension}
          </span>
        </div>

        {/* Content */}
        <div className="relative z-10 p-7 sm:p-8 flex flex-col h-full">
          {/* Header row */}
          <div className="flex items-start justify-between mb-6">
            <motion.div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: `${t.accent}15`, border: `1px solid ${t.accent}35`, color: t.accent }}
              animate={hovered ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 0.5 }}
            >
              {icon}
            </motion.div>
          </div>

          <div className="text-[10px] tracking-[0.25em] font-mono mb-2 uppercase text-gray-400">
            {label}
          </div>

          {/* Title */}
          <h3
            className="text-2xl sm:text-3xl font-bold mb-3 tracking-tight transition-colors duration-300"
            style={{ fontFamily: 'var(--font-heading)', color: hovered ? '#FFFFFF' : '#E2E8F0' }}
          >
            {title}
          </h3>

          {/* Divider line */}
          <motion.div
            className="h-[1px] mb-4"
            animate={{ width: hovered ? '60%' : '20%' }}
            style={{ background: `linear-gradient(90deg, ${t.accent}, transparent)` }}
            transition={{ duration: 0.35 }}
          />

          {/* Description */}
          <p className="text-sm text-gray-400 leading-relaxed mb-6 flex-1 font-sans">{description}</p>

          {/* Action row */}
          <motion.div
            className="flex items-center justify-between pt-4 border-t border-white/5 text-[11px] font-mono tracking-widest uppercase"
            style={{ color: t.accent }}
          >
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-ping" />
              PORTAL READY
            </span>
            <motion.span
              className="font-bold flex items-center gap-1"
              animate={{ x: hovered ? [0, 4, 0] : 0 }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              ENTER ➔
            </motion.span>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

