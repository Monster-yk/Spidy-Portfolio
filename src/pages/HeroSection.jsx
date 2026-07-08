import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import GlitchText from '../components/GlitchText';
import WebStrands from '../components/WebStrands';
import ProfileCard from '../components/ProfileCard';
import ComicPop from '../components/ComicPop';
import { FloatingSpiders, FloatingWebs } from '../components/SpiderSymbols';
import { Target, Handshake, Flame, Search } from 'lucide-react';

const profiles = [
  {
    title: 'The Recruiter',
    label: 'MISSION FILES',
    description: 'Skills, projects, experience — everything you need to know about my dev powers.',
    icon: <Target size={28} />,
    color: 'red',
    path: '/recruiter',
  },
  {
    title: 'Future Friend',
    label: 'FRIEND ZONE',
    description: 'Hobbies, interests, personality, fun facts — the human behind the code.',
    icon: <Handshake size={28} />,
    color: 'blue',
    path: '/friend',
  },
  {
    title: 'Already My Friend',
    label: 'INNER CIRCLE',
    description: 'Memories, jokes, chaos content — you already know what\'s up.',
    icon: <Flame size={28} />,
    color: 'purple',
    path: '/inner-circle',
  },
  {
    title: 'The Stalker',
    label: 'SURVEILLANCE FILES',
    description: 'Timeline, random facts, social links — you found the secret files.',
    icon: <Search size={28} />,
    color: 'yellow',
    path: '/stalker',
  },
];

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden">
      <WebStrands />
      <FloatingSpiders count={6} />
      <FloatingWebs count={2} />

      <ComicPop text="POW!" color="#FF3355" x="5%" y="20%" delay={3} />
      <ComicPop text="THWIP!" color="#4DA3FF" x="88%" y="30%" delay={7} />

      {/* ======= HERO — CENTERED & STRUCTURED ======= */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center">
        {/* Portal glow — centered */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(255,51,85,0.18) 0%, rgba(255,51,85,0.06) 35%, rgba(77,163,255,0.03) 55%, transparent 70%)' }}
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Rings — centered */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full pointer-events-none"
          style={{ border: '1px solid rgba(255,51,85,0.12)' }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full pointer-events-none"
          style={{ border: '1px solid rgba(77,163,255,0.08)' }}
          animate={{ scale: [1.1, 1, 1.1], rotate: [0, 180, 360] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />

        {/* Content — CENTERED */}
        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div className="mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-[10px] tracking-[0.5em] px-5 py-2 rounded-full uppercase inline-block"
              style={{ background: 'linear-gradient(135deg, rgba(255,51,85,0.12), rgba(77,163,255,0.06))', border: '1px solid rgba(255,51,85,0.2)', color: '#FF6680' }}>
              ◆ Spider-Verse Portfolio ◆
            </span>
          </motion.div>

          {/* Name */}
          <motion.div initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
            <GlitchText text="YUVRAJ" className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white/60 block mb-2" />
            <GlitchText text="KARMARKAR" className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] text-glow-red block leading-none" delay={0.2} />
          </motion.div>

          {/* Red line */}
          <motion.div className="w-32 h-[2px] mx-auto mt-6 mb-5"
            style={{ background: 'linear-gradient(90deg, transparent, #FF3355, #4DA3FF, transparent)', boxShadow: '0 0 15px rgba(255,51,85,0.4)' }}
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.7, duration: 0.8 }} />

          {/* Tagline */}
          <motion.p className="text-sm sm:text-base tracking-[0.15em] mb-3" style={{ color: '#8AD0FF' }}
            initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }}>
            Full Stack Developer <span className="text-spider-red">|</span> Cybersecurity Enthusiast <span className="text-spider-red">|</span> Problem Solver
          </motion.p>

          {/* Subtitle */}
          <motion.p className="text-sm tracking-[0.2em] mb-10" style={{ color: '#6B7A8D' }}
            initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.7 }}>
            Building systems, breaking them, and <span className="text-spider-red ">making them stronger.</span>
          </motion.p>

          {/* CTA */}
          <motion.button
            className="relative px-10 py-4 rounded-full text-sm tracking-[0.2em] text-white uppercase cursor-hover border-none overflow-hidden group btn-breathe"
            style={{ background: 'linear-gradient(135deg, #FF3355, #CC1133)' }}
            initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('profiles')?.scrollIntoView({ behavior: 'smooth' })}>
            <span className="relative z-10">⟡ ENTER THE MULTIVERSE ⟡</span>
            <motion.div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: 'linear-gradient(135deg, #FF6680, #C084FC)' }} />
            <div className="absolute inset-0 shimmer rounded-full" />
          </motion.button>
        </div>

        {/* Scroll indicator — centered */}
        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <span className="text-[9px] tracking-[0.4em] text-spider-red/40">SCROLL</span>
          <motion.div className="w-5 h-8 rounded-full border border-spider-red/20 flex items-start justify-center p-1">
            <motion.div className="w-1 h-2 rounded-full bg-spider-red/60" animate={{ y: [0, 12, 0] }} transition={{ duration: 1.5, repeat: Infinity }} />
          </motion.div>
        </motion.div>
      </section>

      {/* ======= PROFILES — CLEAN CENTERED GRID ======= */}
      <section id="profiles" className="relative z-10 py-24 sm:py-32 px-6 sm:px-12">
        <div className="max-w-5xl mx-auto">
          {/* Header — centered */}
          <motion.div className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}>
            <motion.div className="w-16 h-[2px] mx-auto mb-6"
              style={{ background: 'linear-gradient(90deg, transparent, #FF3355, transparent)' }}
              initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} />
            <h2 className="text-5xl sm:text-6xl md:text-7xl text-white mb-3"
              style={{ fontFamily: 'var(--font-bangers)', letterSpacing: '0.04em' }}>
              WHO ARE <span className="gradient-text-red">YOU</span>?
            </h2>
            <p className="text-gray-500 text-sm tracking-[0.3em]">SELECT YOUR IDENTITY TO ENTER A UNIVERSE</p>
          </motion.div>

          {/* Cards — centered 2x2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6 w-full max-w-4xl mx-auto">
            {profiles.map((profile, i) => (
              <ProfileCard key={profile.path} {...profile} index={i} delay={0.1 * i} onClick={() => navigate(profile.path)} />
            ))}
          </div>

          {/* Bottom decoration */}
          <motion.div className="mt-16 flex flex-col items-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <motion.div className="w-px h-16" style={{ background: 'linear-gradient(180deg, #FF3355, transparent)' }}
              initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
            <motion.div className="w-1.5 h-1.5 rounded-full mt-1" style={{ background: '#FF3355' }}
              animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }} />
          </motion.div>
        </div>
      </section>
    </div>
  );
}

