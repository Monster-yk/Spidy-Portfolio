import { motion } from 'framer-motion';

/* Cinematic Spider Emblem SVG */
export function SpiderIcon({ size = 24, color = '#DF1F2D', className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
      {/* Spider Head & Body */}
      <path
        d="M24 6 L28 14 L20 14 Z M24 16 L31 28 L24 38 L17 28 Z"
        fill={color}
      />
      {/* Upper Legs */}
      <path
        d="M20 15 L10 10 L4 18 M28 15 L38 10 L44 18"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Mid Legs */}
      <path
        d="M18 22 L8 24 L3 32 M30 22 L40 24 L45 32"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Lower Legs */}
      <path
        d="M19 28 L10 36 L12 44 M29 28 L38 36 L36 44"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Rear Spikes */}
      <path
        d="M21 34 L15 42 L18 46 M27 34 L33 42 L30 46"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Global Corner Webs in Spider-Man Red and Blue */
export function CornerWebs() {
  return (
    <>
      <div className="fixed top-0 left-0 w-44 md:w-64 h-44 md:h-64 pointer-events-none z-0 opacity-15">
        <svg viewBox="0 0 100 100" fill="none" stroke="#DF1F2D">
          <path d="M0,0 L100,0 M0,0 L70,70 M0,0 L0,100 M0,0 L30,90 M0,0 L90,30" strokeWidth="0.6" />
          <path d="M0,30 Q15,25 30,0 M0,60 Q30,50 60,0 M0,90 Q45,75 90,0 M30,90 Q50,65 70,70" strokeWidth="0.6" />
          <path d="M0,45 Q22.5,37.5 45,0 M0,75 Q45,60 75,0" strokeWidth="0.3" strokeDasharray="2,2" />
        </svg>
      </div>
      <div className="fixed top-0 right-0 w-44 md:w-64 h-44 md:h-64 pointer-events-none z-0 opacity-15" style={{ transform: 'scaleX(-1)' }}>
        <svg viewBox="0 0 100 100" fill="none" stroke="#447BBE">
          <path d="M0,0 L100,0 M0,0 L70,70 M0,0 L0,100 M0,0 L30,90 M0,0 L90,30" strokeWidth="0.6" />
          <path d="M0,30 Q15,25 30,0 M0,60 Q30,50 60,0 M0,90 Q45,75 90,0 M30,90 Q50,65 70,70" strokeWidth="0.6" />
          <path d="M0,45 Q22.5,37.5 45,0 M0,75 Q45,60 75,0" strokeWidth="0.3" strokeDasharray="2,2" />
        </svg>
      </div>
    </>
  );
}

/* Global Subtle Watermark Logo */
export function BackgroundSpiderLogo() {
  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden opacity-[0.08]">
      <SpiderIcon size={550} color="#DF1F2D" />
    </div>
  );
}

/* Subtle Floating Spiders in only Red & Blue */
export function FloatingSpiders({ count = 3 }) {
  const positions = [
    { x: '5%', y: '15%', rotation: 12, size: 20, color: '#DF1F2D', delay: 0 },
    { x: '92%', y: '22%', rotation: -18, size: 20, color: '#447BBE', delay: 1 },
    { x: '90%', y: '75%', rotation: -25, size: 18, color: '#DF1F2D', delay: 2 },
  ].slice(0, count);

  return (
    <>
      {positions.map((p, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none opacity-20"
          style={{ left: p.x, top: p.y, rotate: p.rotation }}
          animate={{ y: [0, -8, 0], rotate: [p.rotation, p.rotation + 6, p.rotation] }}
          transition={{ duration: 6 + i, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
        >
          <SpiderIcon size={p.size} color={p.color} />
        </motion.div>
      ))}
    </>
  );
}
