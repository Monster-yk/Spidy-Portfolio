import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlitchText from '../components/GlitchText';
import { FloatingSpiders, SpiderMask } from '../components/SpiderSymbols';
import { Code, BookOpen, Film, Tv, Sword, Gamepad2, Search, Brain, Moon, Laugh, Sun, Pin, BarChart2, FileText, X } from 'lucide-react';

/* FRIEND PAGE — "PINBOARD / STICKY NOTES" style
   Layout: Hobbies right, Personality left, Fun Facts right */

const topLists = {
  Books: [
    'The Perks of Being a Wallflower',
    'The Cruel Prince',
    'Red Rising',
    'White Nights',
    'The Brothers Karamazov',
    'One of Us Is Lying'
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
    'Navra Maza Navsacha'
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
    'How I Met Your Mother'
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
    'Dr. Stone'
  ],
  Gaming: [
    'Minecraft',
    'Cities: Skylines',
    'Call of Duty',
    'EA Sports Cricket 07',
    'Road Rash',
    'Pocket Tanks'
  ]
};

const hobbies = [
  { icon: <Code size={32} />, name: 'Coding', description: 'Building things and fixing what shouldn\'t be broken', rot: -3 },
  { icon: <BookOpen size={32} />, name: 'Books', description: 'Getting lost in ideas and stories', rot: 2 },
  { icon: <Film size={32} />, name: 'Movies', description: 'Anything from mind-bending to comfort watch', rot: -1.5 },
  { icon: <Tv size={32} />, name: 'Series', description: 'One episode = entire season', rot: 2.5 },
  { icon: <Sword size={32} />, name: 'Anime', description: 'Story + fights + emotional damage', rot: -2 },
  { icon: <Gamepad2 size={32} />, name: 'Gaming', description: 'Strategy, chaos, and occasional rage', rot: 1 },
];

const personality = [
  { trait: 'Curiosity', value: 100, emojis: <Search size={24} />, color: '#FFD400' },
  { trait: 'Mode Switch', value: 99, emojis: <Code size={24} />, color: '#FF4466' },
  { trait: 'Overthinking', value: 95, emojis: <Brain size={24} />, color: '#C084FC' },
  { trait: 'Night Owl', value: 90, emojis: <Moon size={24} />, color: '#5CB8FF' },
  { trait: 'Weird Laugh', value: 85, emojis: <Laugh size={24} />, color: '#FF4466' },
  { trait: 'Early Riser', value: 70, emojis: <Sun size={24} />, color: '#68D391' },
];

const funFacts = [
  { text: 'Enjoys rewatching shows again and again', hoverText: 'Comfort zone > New things', color: '#FF4466', rot: -2.5 },
  { text: 'Can eat mangoes endlessly (this is serious)', hoverText: 'No really, try me.', color: '#FFD400', rot: 1.8 },
  { text: 'Loves pizza + coffee combo', hoverText: 'Don\'t judge.', color: '#5CB8FF', rot: -1.5 },
  { text: 'Feels tired even after 10 hours of sleep', hoverText: 'Brain is always running 🤷', color: '#C084FC', rot: 3 },
  { text: 'Random deep thinking at night', hoverText: 'Usually about the universe.', color: '#FF4466', rot: -2 },
  { text: 'Can switch between productive and lazy instantly', hoverText: 'Deep work -> completely useless in 2s', color: '#68D391', rot: 1.5 },
];

const fadeLeft = { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const fadeRight = { hidden: { opacity: 0, x: 40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };

function Pushpin({ color = '#FF4466' }) {
  return (
    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full z-10"
      style={{ background: color, boxShadow: `0 2px 8px ${color}60, 0 0 12px ${color}30` }} />
  );
}

export default function FriendPage() {
  const [activeModal, setActiveModal] = useState(null);

  return (
    <div className="min-h-screen pt-24 pb-24 relative overflow-hidden">
      <FloatingSpiders count={4} />
      <div className="fixed inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 60% 20%, rgba(92,184,255,0.1) 0%, transparent 50%), radial-gradient(ellipse at 30% 70%, rgba(255,68,102,0.08) 0%, transparent 50%)' }} />

      <motion.div className="absolute bottom-32 right-10 pointer-events-none hidden lg:block" style={{ opacity: 0.04 }}
        animate={{ y: [0, -8, 0] }} transition={{ duration: 8, repeat: Infinity }}>
        <SpiderMask size={160} />
      </motion.div>

      <div className="absolute top-20 left-0 right-0 h-[1px] pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent 5%, rgba(255,68,102,0.1) 20%, rgba(92,184,255,0.08) 80%, transparent 95%)', transform: 'rotate(-2deg)' }} />
      <div className="absolute top-1/2 left-0 right-0 h-[1px] pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent 10%, rgba(192,132,252,0.08) 30%, rgba(255,68,102,0.06) 70%, transparent 90%)', transform: 'rotate(1.5deg)' }} />

      {/* Header — centered */}
      <motion.div className="text-center mb-24 px-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <motion.span className="inline-flex items-center gap-2 text-[10px] tracking-[0.5em] mb-4 px-4 py-1.5 rounded-full uppercase "
          style={{ background: 'rgba(92,184,255,0.1)', border: '1px solid rgba(92,184,255,0.25)', color: '#8AD0FF' }}>
          <Pin size={12} /> PINBOARD — GETTING TO KNOW ME
        </motion.span>
        <GlitchText text="FRIEND ZONE" className="text-5xl sm:text-7xl md:text-8xl text-white text-glow-blue block" />
        <motion.div className="w-24 h-[2px] mx-auto mt-4 mb-3"
          style={{ background: 'linear-gradient(90deg, transparent, #5CB8FF, #FF4466, transparent)' }}
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5 }} />
        <p className="text-gray-400 text-sm">Things I care about, pinned right here. <span className="text-electric-blue ">Unpin at your own risk.</span></p>
      </motion.div>

      {/* ===== HOBBIES — RIGHT SIDE ===== */}
      <motion.section className="mb-28 relative z-10 section-right" initial="hidden" whileInView="show" viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
        <motion.div variants={fadeRight}>
          <div className="flex justify-end">
            <h3 className="text-2xl text-white mb-8 flex items-center justify-end gap-2" style={{ fontFamily: 'var(--font-bangers)' }}>
              <Pin size={24} /> THINGS I <span className="gradient-text-red">LOVE</span>
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {hobbies.map((h) => (
              <motion.div key={h.name}
                variants={{ hidden: { opacity: 0, scale: 0.8, rotate: h.rot * 2 }, show: { opacity: 1, scale: 1, rotate: h.rot, transition: { duration: 0.5, type: 'spring' } } }}
                whileHover={{ rotate: 0, scale: 1.08, y: -8, zIndex: 10 }}
                onClick={() => topLists[h.name] && setActiveModal(h.name)}
                className={`relative p-5 rounded-xl ${topLists[h.name] ? 'cursor-pointer' : 'cursor-default'}`}
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', transform: `rotate(${h.rot}deg)` }}>
                <Pushpin color={h.rot < 0 ? '#FF4466' : '#5CB8FF'} />
                <motion.span className="text-4xl block mb-3 mt-2"
                  animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.15, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}>{h.icon}</motion.span>
                <h4 className="text-white text-sm mb-1" style={{ fontFamily: 'var(--font-bangers)', letterSpacing: '0.05em' }}>{h.name}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{h.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* ===== PERSONALITY — LEFT SIDE ===== */}
      <motion.section className="mb-28 relative z-10 section-left" initial="hidden" whileInView="show" viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}>
        <motion.div variants={fadeLeft}>
          <h3 className="text-2xl text-white mb-8 flex items-center gap-2" style={{ fontFamily: 'var(--font-bangers)' }}>
            <BarChart2 size={24} /> PERSONALITY <span className="gradient-text-red">STATS</span>
          </h3>
          <div className="grid gap-5">
            {personality.map((p) => (
              <motion.div key={p.trait}
                variants={{ hidden: { opacity: 0, x: -30 }, show: { opacity: 1, x: 0 } }}
                whileHover={{ x: 6 }}
                className="glass-card p-6 flex items-center gap-5 relative overflow-hidden">
                <span className="text-2xl w-10 text-center shrink-0">{p.emojis}</span>
                <div className="flex-1">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-white">{p.trait}</span>
                    <span className="text-sm " style={{ color: p.color }}>{p.value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${p.color}, ${p.color}80)`, boxShadow: `0 0 12px ${p.color}40` }}
                      initial={{ width: 0 }} whileInView={{ width: `${p.value}%` }}
                      viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* ===== FUN FACTS — RIGHT SIDE ===== */}
      <motion.section className="relative z-10 section-right" initial="hidden" whileInView="show" viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
        <motion.div variants={fadeRight}>
          <div className="flex justify-end">
            <h3 className="text-2xl text-white mb-8 flex items-center justify-end gap-2" style={{ fontFamily: 'var(--font-bangers)' }}>
              <FileText size={24} /> FUN <span className="gradient-text-red">FACTS</span>
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
            {funFacts.map((f, i) => (
              <motion.div key={i}
                variants={{ hidden: { opacity: 0, scale: 0.7, rotate: f.rot * 2 }, show: { opacity: 1, scale: 1, rotate: f.rot } }}
                whileHover={{ rotate: 0, scale: 1.05, y: -6, zIndex: 10 }}
                className="relative p-6 rounded-xl cursor-default group overflow-hidden"
                style={{ background: `${f.color}08`, border: `1px solid ${f.color}15`, transform: `rotate(${f.rot}deg)` }}>
                <Pushpin color={f.color} />
                <span className="text-xl block mb-2 mt-1" style={{ fontFamily: 'var(--font-bangers)', color: f.color }}>#{i + 1}</span>
                <p className="text-sm text-gray-300 leading-relaxed group-hover:-translate-y-8 transition-transform duration-300">{f.text}</p>
                <div className="absolute left-6 right-6 bottom-4 text-sm italic font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: f.color }}>
                  {f.hoverText}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* Modal for Top 10 Lists */}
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
              style={{ background: 'rgba(5,8,15,0.8)', backdropFilter: 'blur(8px)' }}
              onClick={() => setActiveModal(null)}
            />
            <motion.div
              className="relative w-full max-w-lg glass-card p-8 rounded-2xl border border-white/10"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
            >
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                onClick={() => setActiveModal(null)}
              >
                <X size={24} />
              </button>
              
              <h3 className="text-3xl text-white mb-6" style={{ fontFamily: 'var(--font-bangers)' }}>
                TOP 10 <span className="text-spider-red uppercase">{activeModal}</span>
              </h3>
              
              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                {topLists[activeModal]?.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-4 p-3 rounded-lg"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
                  >
                    <span className="text-xl font-bold" style={{ color: '#FF4466', fontFamily: 'var(--font-bangers)' }}>
                      #{index + 1}
                    </span>
                    <span className="text-gray-200">{item}</span>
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

