import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import GlitchText from '../components/GlitchText';
import WebStrands from '../components/WebStrands';
import ProfileCard from '../components/ProfileCard';
import ComicPop from '../components/ComicPop';
import { FloatingSpiders, FloatingWebs } from '../components/SpiderSymbols';
import { Target, Handshake, Flame, Search, Radio, ChevronDown, Compass } from 'lucide-react';

const profiles = [
  {
    title: 'The Recruiter',
    label: 'CLASSIFIED MISSION DOSSIER',
    description: 'Technical arsenal, verified architecture, high-impact systems, and engineering telemetry.',
    icon: <Target size={24} />,
    color: 'red',
    path: '/recruiter',
  },
  {
    title: 'Future Friend',
    label: 'MULTIVERSE LOUNGE & PASSIONS',
    description: 'Anime, cinema, gaming, curiosity indices, and what fuels the mind behind the terminal.',
    icon: <Handshake size={24} />,
    color: 'blue',
    path: '/friend',
  },
  {
    title: 'Inner Circle',
    label: 'ENCRYPTED COMMS FREQUENCY',
    description: 'Uncensored group chat logs, chaotic late-night chronicles, and core friendship archives.',
    icon: <Flame size={24} />,
    color: 'purple',
    path: '/inner-circle',
  },
  {
    title: 'The Stalker',
    label: 'SPIDER-SOCIETY DATABASE',
    description: 'Canon timeline, intelligence reports, tracking frequencies, and full surveillance dossier.',
    icon: <Search size={24} />,
    color: 'yellow',
    path: '/stalker',
  },
];

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden min-h-screen">
      <WebStrands />
      <FloatingSpiders count={6} />
      <FloatingWebs count={3} />

      {/* Spider-Sense & Multiverse Telemetry Anomaly Overlays */}
      <ComicPop text="[DIMENSION SHIFT DETECTED]" color="#00F0FF" x="6%" y="22%" delay={2} />
      <ComicPop text="[⚡ SPIDER-SENSE TINGLING]" color="#FF0055" x="82%" y="28%" delay={5} />

      {/* ======= HERO — CINEMATIC MULTIVERSE GATEWAY ======= */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center pt-20">
        {/* Dimensional Multiverse Warp Core */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(255,0,85,0.18) 0%, rgba(0,240,255,0.08) 35%, rgba(153,0,255,0.04) 60%, transparent 75%)',
          }}
          animate={{ scale: [1, 1.15, 1], rotate: [0, 90, 180, 360] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Quantum Orbital Rings */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full pointer-events-none"
          style={{ border: '1px solid rgba(0,240,255,0.12)' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full pointer-events-none"
          style={{ border: '1px solid rgba(255,0,85,0.14)' }}
          animate={{ rotate: -360, scale: [1, 1.04, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Content Container */}
        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Top Status Pill */}
          <motion.div
            className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full backdrop-blur-md border border-cyan-500/30 bg-cyan-950/20 text-cyan-400 text-xs font-mono tracking-[0.25em] uppercase shadow-[0_0_20px_rgba(0,240,255,0.15)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Radio size={13} className="animate-pulse text-cyan-400" />
            <span>EARTH-1610 // MULTIVERSE PORTAL ONLINE</span>
          </motion.div>

          {/* Name Display */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlitchText
              text="YUVRAJ"
              className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white block mb-1 font-black"
            />
            <GlitchText
              text="KARMARKAR"
              className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] gradient-text-red block leading-none font-black text-glow-red"
              delay={0.2}
            />
          </motion.div>

          {/* Glowing Quantum Divider */}
          <motion.div
            className="w-40 h-[2px] mx-auto mt-6 mb-5"
            style={{
              background: 'linear-gradient(90deg, transparent, #FF0055, #00F0FF, transparent)',
              boxShadow: '0 0 20px rgba(0, 240, 255, 0.6)',
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          />

          {/* Primary Tagline */}
          <motion.p
            className="text-base sm:text-lg font-mono tracking-widest uppercase mb-3 text-cyan-300 drop-shadow-md"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            Full Stack Developer <span className="text-[#FF0055]">⚡</span> Cybersecurity Enthusiast <span className="text-[#FF0055]">⚡</span> Problem Solver
          </motion.p>

          {/* Subtitle */}
          <motion.p
            className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed font-sans"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            Architecting robust systems, identifying security anomalies, and <span className="text-white font-semibold">pushing computational limits across dimensions.</span>
          </motion.p>

          {/* Primary CTA */}
          <motion.button
            className="relative px-9 py-4 rounded-full text-xs font-mono font-bold tracking-[0.25em] text-white uppercase cursor-hover border border-white/20 overflow-hidden group btn-breathe"
            style={{ background: 'linear-gradient(135deg, #FF0055, #9900FF)' }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('dimensions')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="relative z-10 flex items-center gap-2">
              <Compass size={16} /> ENTER MULTIVERSE DIMENSIONS
            </span>
            <div className="absolute inset-0 shimmer rounded-full" />
          </motion.button>
        </div>

        {/* Cinematic Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-hover"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          onClick={() => document.getElementById('dimensions')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-[10px] font-mono tracking-[0.3em] text-cyan-400 uppercase">SELECT DIMENSION</span>
          <ChevronDown size={18} className="text-cyan-400" />
        </motion.div>
      </section>

      {/* ======= MULTIVERSE PORTALS SECTION ======= */}
      <section id="dimensions" className="relative z-10 py-24 sm:py-32 px-6 sm:px-12">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/30 bg-red-950/20 text-red-400 text-[10px] font-mono tracking-widest uppercase mb-4">
              <span>MULTIVERSE SECTOR 001</span>
            </div>
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mb-3"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              CHOOSE YOUR <span className="gradient-text-red">REALITY</span>
            </h2>
            <p className="text-gray-400 text-sm font-mono tracking-widest uppercase">
              SELECT A DIMENSIONAL FREQUENCY TO ACCESS CLASSIFIED INTEL
            </p>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {profiles.map((profile, i) => (
              <ProfileCard
                key={profile.path}
                {...profile}
                delay={0.1 * i}
                onClick={() => navigate(profile.path)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


