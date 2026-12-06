import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlitchText from '../components/GlitchText';
import { FloatingSpiders, SpiderMask } from '../components/SpiderSymbols';
import { Code, BookOpen, Film, Tv, Sword, Gamepad2, Search, Brain, Moon, Laugh, Sun, Sparkles, Activity, Layers, X } from 'lucide-react';

/* FRIEND PAGE — "MULTIVERSE LOUNGE // EARTH-65" */

const topLists = {
  Books: [
    'The Perks of Being a Wallflower',
    'The Cruel Prince',
    'Red Rising',
    'White Nights',
    'The Brothers Karamazov',
    'One of Us Is Lying',
  ],
  Movies: [
    'The Dark Knight',
    'Inception',
    'Interstellar',
    'Avengers: Endgame',
    'Spider-Man: No Way Home',
    'The Godfather',
    'The Shawshank Redemption',
    'Toy Story',
    'Cars',
    'Navra Maza Navsacha',
  ],
  Series: [
    'Chernobyl',
    'Game of Thrones',
    'Breaking Bad',
    'Better Call Saul',
    'Stranger Things',
    'The Big Bang Theory',
    'Mindhunter',
    'Brooklyn Nine-Nine',
    'Friends',
    'How I Met Your Mother',
  ],
  Anime: [
    'Naruto',
    'One Piece',
    'Attack on Titan',
    'Demon Slayer: Kimetsu no Yaiba',
    'Monster',
    'Vinland Saga',
    "Frieren: Beyond Journey's End",
    'Death Note',
    'Rascal Does Not Dream of Bunny Girl Senpai',
    'Dr. Stone',
  ],
  Gaming: [
    'Minecraft',
    'Cities: Skylines',
    'Call of Duty',
    'EA Sports Cricket 07',
    'Road Rash',
    'Pocket Tanks',
  ],
};

const hobbies = [
  { icon: <Code size={24} />, name: 'Coding', description: 'Architecting scalable systems and dissecting low-level logic', color: '#00F0FF' },
  { icon: <BookOpen size={24} />, name: 'Books', description: 'Psychology, philosophy, gripping narratives, and classics', color: '#FF0055' },
  { icon: <Film size={24} />, name: 'Movies', description: 'Mind-bending cinematic masterpieces and comfort viewings', color: '#FFE600' },
  { icon: <Tv size={24} />, name: 'Series', description: 'Immersive multi-season arcs with deep character evolution', color: '#9900FF' },
  { icon: <Sword size={24} />, name: 'Anime', description: 'High-stakes battle choreography, philosophical depth & world-building', color: '#FF5577' },
  { icon: <Gamepad2 size={24} />, name: 'Gaming', description: 'Strategic simulation, multiplayer tactical chaos & retro favorites', color: '#0070F3' },
];

const personality = [
  { trait: 'Curiosity Index', value: 100, icon: <Search size={20} />, color: '#00F0FF' },
  { trait: 'Deep Focus Flow', value: 99, icon: <Code size={20} />, color: '#FF0055' },
  { trait: 'Analytical Overthinking', value: 95, icon: <Brain size={20} />, color: '#9900FF' },
  { trait: 'Night Patrol Energy', value: 90, icon: <Moon size={20} />, color: '#5CB8FF' },
  { trait: 'Spontaneous Humor', value: 85, icon: <Laugh size={20} />, color: '#FFE600' },
  { trait: 'Morning Velocity', value: 70, icon: <Sun size={20} />, color: '#00F0FF' },
];

const funFacts = [
  { text: 'Rewatches comfort shows on endless loops during code marathons', hoverText: 'Familiar worlds fuel uninterrupted flow state', color: '#00F0FF' },
  { text: 'Uncapped mango consumption capacity (statistically verified)', hoverText: 'Peak seasonal energy multiplier 🥭', color: '#FFE600' },
  { text: 'Espresso + Artisan Pizza is the ultimate debugging fuel', hoverText: 'Zero compromises on nourishment', color: '#FF0055' },
  { text: 'Awakens with neural activity already at maximum RPM', hoverText: 'Background processes running 24/7 🚀', color: '#9900FF' },
  { text: 'Cosmic scale & simulation theory contemplations at 2 AM', hoverText: 'Exploring the multiverse architecture', color: '#5CB8FF' },
  { text: 'Switches between hyper-deep work and chill state instantly', hoverText: 'Dynamic thread management in real-time', color: '#00F0FF' },
];

const fadeLeft = { hidden: { opacity: 0, x: -35 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };
const fadeRight = { hidden: { opacity: 0, x: 35 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };

export default function FriendPage() {
  const [activeModal, setActiveModal] = useState(null);

  return (
    <div className="min-h-screen pt-24 pb-24 relative overflow-hidden">
      <FloatingSpiders count={4} />
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 65% 20%, rgba(0,240,255,0.1) 0%, transparent 50%), radial-gradient(ellipse at 35% 70%, rgba(255,0,85,0.08) 0%, transparent 50%)',
        }}
      />

      <motion.div
        className="absolute bottom-32 right-10 pointer-events-none hidden lg:block"
        style={{ opacity: 0.05 }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      >
        <SpiderMask size={200} color="#00F0FF" />
      </motion.div>

      {/* Header */}
      <motion.div className="text-center mb-20 px-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="text-[10px] font-mono tracking-[0.3em] text-cyan-400 uppercase">
            [DIMENSION: EARTH-65 // CASUAL FREQUENCY]
          </span>
        </div>

        <GlitchText text="MULTIVERSE LOUNGE" className="text-5xl sm:text-7xl md:text-8xl text-white text-glow-cyan block font-black" />

        <motion.div
          className="w-32 h-[2px] mx-auto mt-4 mb-4"
          style={{ background: 'linear-gradient(90deg, transparent, #00F0FF, #FF0055, transparent)' }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5 }}
        />

        <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed font-sans">
          The human behind the terminal. Curated passions, media vaults, personality telemetry, and dimensional trivia.
        </p>
      </motion.div>

      {/* ===== HOBBIES / PASSIONS ===== */}
      <motion.section
        className="mb-28 relative z-10 section-right"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.div variants={fadeRight}>
          <div className="flex justify-end items-center gap-3 mb-8">
            <h3
              className="text-2xl font-bold text-white flex items-center gap-2"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <Sparkles size={22} className="text-cyan-400" /> PASSIONS &amp; <span className="gradient-text-cyan">MEDIA VAULTS</span>
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {hobbies.map((h) => (
              <motion.div
                key={h.name}
                variants={{ hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } }}
                whileHover={{ scale: 1.05, y: -6, borderColor: h.color }}
                onClick={() => topLists[h.name] && setActiveModal(h.name)}
                className={`p-5 rounded-2xl glass-card border border-white/10 relative overflow-hidden transition-all ${
                  topLists[h.name] ? 'cursor-pointer' : 'cursor-default'
                }`}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{ background: `linear-gradient(90deg, ${h.color}, transparent)` }}
                />

                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 text-white"
                  style={{ background: `${h.color}15`, border: `1px solid ${h.color}35` }}
                >
                  {h.icon}
                </div>

                <h4 className="text-white text-base font-bold mb-1 tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                  {h.name}
                </h4>

                <p className="text-gray-400 text-xs leading-relaxed font-sans">{h.description}</p>

                {topLists[h.name] && (
                  <div className="mt-3 text-[10px] font-mono text-cyan-400 flex items-center gap-1 font-semibold">
                    <span>VIEW VAULT</span> ➔
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* ===== PERSONALITY TELEMETRY ===== */}
      <motion.section
        className="mb-28 relative z-10 section-left"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}
      >
        <motion.div variants={fadeLeft}>
          <div className="flex items-center gap-3 mb-8">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
              <Activity size={22} className="text-[#FF0055]" /> ATTRIBUTE <span className="gradient-text-red">TELEMETRY</span>
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {personality.map((p) => (
              <motion.div
                key={p.trait}
                variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}
                whileHover={{ x: 4 }}
                className="glass-card p-5 flex items-center gap-4 rounded-xl border border-white/10 relative overflow-hidden"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: `${p.color}15`, color: p.color, border: `1px solid ${p.color}35` }}
                >
                  {p.icon}
                </div>

                <div className="flex-1">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-bold text-white font-mono">{p.trait}</span>
                    <span className="text-xs font-mono font-bold" style={{ color: p.color }}>
                      {p.value}%
                    </span>
                  </div>

                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${p.color}, #00F0FF)` }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${p.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* ===== SUB-CONSCIOUS ANOMALY LOGS ===== */}
      <motion.section
        className="relative z-10 section-right"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.div variants={fadeRight}>
          <div className="flex justify-end items-center gap-3 mb-8">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
              <Layers size={22} className="text-[#FFE600]" /> ANOMALY <span className="gradient-text-red">LOGS</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {funFacts.map((f, i) => (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                whileHover={{ y: -6, borderColor: f.color }}
                className="p-6 rounded-2xl glass-card border border-white/10 relative overflow-hidden group cursor-default transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono tracking-widest uppercase font-bold" style={{ color: f.color }}>
                    LOG #{String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: f.color }} />
                </div>

                <p className="text-sm text-gray-300 leading-relaxed group-hover:text-white transition-colors mb-3 font-sans">
                  {f.text}
                </p>

                <div
                  className="text-xs italic font-mono pt-3 border-t border-white/5 opacity-70 group-hover:opacity-100 transition-opacity"
                  style={{ color: f.color }}
                >
                  "{f.hoverText}"
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* Modal for Media Vaults */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ background: 'rgba(5, 7, 14, 0.85)', backdropFilter: 'blur(12px)' }}
              onClick={() => setActiveModal(null)}
            />
            <motion.div
              className="relative w-full max-w-lg glass-card p-8 rounded-2xl border border-cyan-500/30 shadow-[0_0_50px_rgba(0,240,255,0.2)]"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
            >
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-hover border-none bg-transparent"
                onClick={() => setActiveModal(null)}
              >
                <X size={22} />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span className="text-[10px] font-mono tracking-[0.25em] text-cyan-400 uppercase">
                  CLASSIFIED MEDIA ARCHIVE
                </span>
              </div>

              <h3 className="text-3xl font-bold text-white mb-6 tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                TOP PICKS // <span className="gradient-text-cyan uppercase">{activeModal}</span>
              </h3>

              <div className="space-y-2.5 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar font-sans">
                {topLists[activeModal]?.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    className="flex items-center gap-4 p-3.5 rounded-xl border border-white/5 bg-white/5"
                  >
                    <span
                      className="text-lg font-black font-mono"
                      style={{ color: '#00F0FF' }}
                    >
                      #{String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-gray-200 text-sm font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


