import { motion } from 'framer-motion';

/* Small spider icon SVG */
function SpiderIcon({ size = 20, color = 'rgba(255,51,85,0.08)', className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} className={className}>
      <circle cx="12" cy="10" r="3" />
      <circle cx="12" cy="16" r="2" />
      <path d="M12 7 L6 2M12 7 L18 2M12 7 L4 5M12 7 L20 5" stroke={color} strokeWidth="1.2" fill="none" />
      <path d="M12 18 L6 23M12 18 L18 23M12 18 L4 20M12 18 L20 20" stroke={color} strokeWidth="1.2" fill="none" />
    </svg>
  );
}

/* Web pattern SVG */
function WebPattern({ size = 120, color = 'rgba(255,51,85,0.04)', className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} style={{ opacity: 0.6 }}>
      {/* Radial lines */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
        <line key={angle} x1="50" y1="50"
          x2={50 + 48 * Math.cos(angle * Math.PI / 180)}
          y2={50 + 48 * Math.sin(angle * Math.PI / 180)}
          stroke={color} strokeWidth="0.5" />
      ))}
      {/* Concentric web rings */}
      {[15, 30, 45].map(r => (
        <circle key={r} cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="0.4" />
      ))}
    </svg>
  );
}

/* Floating spider symbols scattered across a section */
export function FloatingSpiders({ count = 6 }) {
  const positions = [
    { x: '5%', y: '15%', rotation: 25, size: 18, delay: 0 },
    { x: '88%', y: '22%', rotation: -15, size: 14, delay: 1 },
    { x: '12%', y: '55%', rotation: 45, size: 20, delay: 2 },
    { x: '92%', y: '65%', rotation: -30, size: 16, delay: 3 },
    { x: '8%', y: '82%', rotation: 10, size: 22, delay: 1.5 },
    { x: '85%', y: '88%', rotation: -45, size: 12, delay: 2.5 },
    { x: '50%', y: '8%', rotation: 0, size: 16, delay: 0.5 },
    { x: '35%', y: '92%', rotation: 20, size: 14, delay: 3.5 },
  ].slice(0, count);

  return (
    <>
      {positions.map((p, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{ left: p.x, top: p.y, rotate: p.rotation }}
          animate={{ y: [0, -12, 0], rotate: [p.rotation, p.rotation + 10, p.rotation] }}
          transition={{ duration: 5 + i, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
        >
          <SpiderIcon size={p.size} color={`rgba(255,51,85,${0.06 + i * 0.01})`} />
        </motion.div>
      ))}
    </>
  );
}

/* Floating web patterns */
export function FloatingWebs({ count = 3 }) {
  const positions = [
    { x: '-2%', y: '10%', rotation: 0, size: 150 },
    { x: '85%', y: '40%', rotation: 45, size: 120 },
    { x: '5%', y: '75%', rotation: -20, size: 100 },
    { x: '80%', y: '85%', rotation: 30, size: 130 },
  ].slice(0, count);

  return (
    <>
      {positions.map((p, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{ left: p.x, top: p.y }}
          animate={{ rotate: [p.rotation, p.rotation + 15, p.rotation] }}
          transition={{ duration: 20 + i * 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <WebPattern size={p.size} />
        </motion.div>
      ))}
    </>
  );
}

/* Spider-Man mask silhouette for decorative use */
export function SpiderMask({ size = 60, color = 'rgba(255,51,85,0.06)', className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
      {/* Mask shape */}
      <path d="M50 5 C20 5 5 30 5 55 C5 80 25 95 50 95 C75 95 95 80 95 55 C95 30 80 5 50 5Z" fill={color} />
      {/* Eyes */}
      <path d="M25 40 L38 30 L45 45 L30 55Z" fill="rgba(255,255,255,0.15)" />
      <path d="M75 40 L62 30 L55 45 L70 55Z" fill="rgba(255,255,255,0.15)" />
    </svg>
  );
}

/* Global Corner Webs */
export function CornerWebs() {
  return (
    <>
      <div className="fixed top-0 left-0 w-40 md:w-64 h-40 md:h-64 pointer-events-none z-0" style={{ opacity: 0.15 }}>
        <svg viewBox="0 0 100 100" fill="none" stroke="rgba(255,68,102,1)">
          <path d="M0,0 L100,0 M0,0 L70,70 M0,0 L0,100 M0,0 L30,90 M0,0 L90,30" strokeWidth="0.5" />
          <path d="M0,30 Q15,25 30,0 M0,60 Q30,50 60,0 M0,90 Q45,75 90,0 M30,90 Q50,65 70,70" strokeWidth="0.5" />
          <path d="M0,45 Q22.5,37.5 45,0 M0,75 Q45,60 75,0 M45,0 Q52.5,15 60,0 M0,45 Q15,52.5 0,60" strokeWidth="0.3" strokeDasharray="1,1" />
        </svg>
      </div>
      <div className="fixed top-0 right-0 w-40 md:w-64 h-40 md:h-64 pointer-events-none z-0" style={{ opacity: 0.15, transform: 'scaleX(-1)' }}>
        <svg viewBox="0 0 100 100" fill="none" stroke="rgba(92,184,255,1)">
          <path d="M0,0 L100,0 M0,0 L70,70 M0,0 L0,100 M0,0 L30,90 M0,0 L90,30" strokeWidth="0.5" />
          <path d="M0,30 Q15,25 30,0 M0,60 Q30,50 60,0 M0,90 Q45,75 90,0 M30,90 Q50,65 70,70" strokeWidth="0.5" />
          <path d="M0,45 Q22.5,37.5 45,0 M0,75 Q45,60 75,0 M45,0 Q52.5,15 60,0 M0,45 Q15,52.5 0,60" strokeWidth="0.3" strokeDasharray="1,1" />
        </svg>
      </div>
    </>
  );
}

/* Global Background Spider Logo Overlay */
export function BackgroundSpiderLogo() {
  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden mix-blend-screen">
      <motion.div
        animate={{ opacity: [0.03, 0.06, 0.02, 0.05, 0.03], scale: [1, 1.02, 0.98, 1.01, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <SpiderMask size={80} className="w-[80vw] md:w-[60vw] max-w-[800px] h-auto" color="rgba(255,68,102,0.07)" />
      </motion.div>
    </div>
  );
}

/* Animated dangling spider from top */
export function DanglingSpider() {
  return (
    <div className="fixed top-0 right-[15%] md:right-[25%] lg:right-[30%] w-10 h-screen pointer-events-none z-40 flex justify-center">
      <motion.div
        className="flex flex-col items-center origin-top absolute top-0"
        initial={{ y: "-100%" }}
        animate={{ y: ["-20%", "40%", "10%", "30%", "-20%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        style={{ height: '60vh' }}
      >
        {/* Drop web */}
        <div className="w-[1px] h-full" style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.05), rgba(255,255,255,0.2))', boxShadow: '0 0 5px rgba(255,255,255,0.3)' }} />
        {/* Animated spider body */}
        <motion.div className="-mt-[6px] origin-top" animate={{ rotate: [-15, 15, -10, 10, -15], scale: [1, 1.05, 1] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
          <SpiderIcon size={32} color="#FF7799" />
        </motion.div>
      </motion.div>
    </div>
  );
}

export { SpiderIcon, WebPattern };
