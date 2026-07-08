import { motion } from 'framer-motion';
import GlitchText from '../components/GlitchText';
import { FloatingSpiders, FloatingWebs } from '../components/SpiderSymbols';
import { Skull, Frown, HelpCircle, Flame, Moon, Droplets, MessageSquare, Clock, Rocket, Coffee, Users, Unlock, MessageCircle, Star, Bug } from 'lucide-react';

/* INNER CIRCLE PAGE — "GROUP CHAT / MESSAGES" style
   Layout: Jokes left, Chaos right, Memories left */

const insideJokes = [
  { text: '"OMG I have died 5 times in this ride', reaction: <Skull size={18} />, from: 'Akshad', side: 'right' },
  { text: '"I\'ll never forget this', reaction: <Frown size={18} />, from: 'Prathemesh', side: 'left' },
  { text: '"Vypari ahhet ithe bolva tyanna', reaction: <HelpCircle size={18} />, from: 'Venkatesh', side: 'right' },
  { text: '"108 litre"', reaction: <Flame size={18} />, from: 'We don\'t know', side: 'left' },
];

const chaosContent = [
  { title: 'The All-Night Talk', description: 'Spent the whole night talking about completely random unrelated topics with friends. No regrets.', vibe: 'CHAOS: MAX', icon: <Moon size={12}/>, color: '#FF4466' },
  { title: 'Pool Jump at 3 AM', description: 'Danced and jumped into a pool at 3 AM. Peak chaos energy. No explanation needed.', vibe: 'CHAOS: LEGENDARY', icon: <Droplets size={12}/>, color: '#5CB8FF' },
  { title: '"Lord tavera"', description: 'Traveled in tavera with friends where normal sitting was hell as we were over capacity', vibe: 'CHAOS: EPIC', icon: <MessageSquare size={12}/>, color: '#FFD400' },
  { title: 'Friends lost bag', description: 'Friends lost my bag and I had to travel far just to get my own bag', vibe: 'CHAOS: INFINITE', icon: <Clock size={12}/>, color: '#C084FC' },
];

const memories = [
  { text: 'Traveling every year with friends', emoji: <Rocket size={24} color="#FF4466" /> },
  { text: 'The curse of 14 was broken for once to play cards', emoji: <Coffee size={24} color="#5CB8FF" /> },
  { text: 'Watched the chhota bheem movie with brothers', emoji: <Users size={24} color="#FFD400" /> },
  { text: 'Watching naruto', emoji: <Unlock size={24} color="#C084FC" /> },
];

const fadeLeft = { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const fadeRight = { hidden: { opacity: 0, x: 40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };

function ChatBubble({ text, reaction, from, side, delay = 0 }) {
  const isLeft = side === 'left';
  return (
    <motion.div
      className={`flex ${isLeft ? 'justify-start' : 'justify-end'} mb-4`}
      initial={{ opacity: 0, x: isLeft ? -30 : 30, scale: 0.9 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4, type: 'spring', stiffness: 200 }}
    >
      <motion.div
        className={`max-w-[75%] sm:max-w-[60%] p-5 relative cursor-hover group ${isLeft ? 'rounded-2xl rounded-bl-md' : 'rounded-2xl rounded-br-md'}`}
        style={{
          background: isLeft
            ? 'linear-gradient(135deg, rgba(255,68,102,0.1), rgba(255,68,102,0.03))'
            : 'linear-gradient(135deg, rgba(92,184,255,0.1), rgba(92,184,255,0.03))',
          border: `1px solid ${isLeft ? 'rgba(255,68,102,0.15)' : 'rgba(92,184,255,0.15)'}`,
        }}
        whileHover={{ scale: 1.02 }}
      >
        <span className="text-[9px] tracking-wider block mb-2"
          style={{ color: isLeft ? '#FF4466' : '#5CB8FF' }}>{from}</span>
        <p className="text-sm text-gray-300 leading-relaxed">{text}</p>
        <motion.span
          className="absolute -bottom-3 px-2 py-1 rounded-full flex items-center justify-center bg-[#0A0F1E]/90 border border-white/10 group-hover:gap-1.5 transition-all cursor-hover overflow-hidden shadow-lg z-10"
          style={{ [isLeft ? 'right' : 'left']: '12px' }}
          whileHover={{ scale: 1.1 }}
        >
          {reaction} <span className="text-[12px] opacity-0 max-w-0 group-hover:opacity-100 group-hover:max-w-[50px] transition-all duration-300 whitespace-nowrap">😂🔥</span>
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

function TypingIndicator() {
  return (
    <motion.div className="flex justify-start mb-4"
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
      <div className="p-3 rounded-2xl rounded-bl-md flex gap-1.5"
        style={{ background: 'rgba(255,68,102,0.06)', border: '1px solid rgba(255,68,102,0.1)' }}>
        {[0, 1, 2].map(i => (
          <motion.div key={i} className="w-2 h-2 rounded-full bg-spider-red/50"
            animate={{ y: [0, -6, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }} />
        ))}
      </div>
    </motion.div>
  );
}

export default function InnerCirclePage() {
  return (
    <div className="min-h-screen pt-24 pb-24 relative overflow-hidden">
      <FloatingSpiders count={4} />
      <FloatingWebs count={2} />
      <div className="fixed inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 20%, rgba(192,132,252,0.1) 0%, transparent 50%), radial-gradient(ellipse at 30% 70%, rgba(255,68,102,0.08) 0%, transparent 50%)' }} />

      <motion.div className="text-center mb-24 px-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <motion.span className="inline-flex items-center gap-2 text-[10px] tracking-[0.5em] mb-4 px-4 py-1.5 rounded-full uppercase "
          style={{ background: 'rgba(192,132,252,0.12)', border: '1px solid rgba(192,132,252,0.25)', color: '#C084FC' }}>
          <MessageCircle size={12} /> GROUP CHAT — BEST FRIENDS ONLY
        </motion.span>
        <GlitchText text="INNER CIRCLE" className="text-5xl sm:text-7xl md:text-8xl text-white text-glow-purple block" />
        <motion.div className="w-24 h-[2px] mx-auto mt-4 mb-3"
          style={{ background: 'linear-gradient(90deg, transparent, #C084FC, #FF4466, transparent)' }}
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5 }} />
        <p className="text-gray-400 text-sm">Memories, chaos, inside jokes — <span className="text-neon-purple ">you already know what's up.</span></p>
      </motion.div>

      {/* ===== INSIDE JOKES — LEFT SIDE ===== */}
      <motion.section className="mb-28 relative z-10 section-left">
        <motion.div variants={fadeLeft} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <div className="flex items-center gap-3 mb-8">
            <h3 className="text-lg text-gray-400 flex items-center gap-2" style={{ fontFamily: 'var(--font-bangers)', letterSpacing: '0.1em' }}><MessageCircle size={18} /> INSIDE JOKES</h3>
            <div className="h-[1px] flex-1 max-w-32" style={{ background: 'linear-gradient(90deg, rgba(192,132,252,0.3), transparent)' }} />
          </div>
          <div>
            {insideJokes.map((joke, i) => (
              <ChatBubble key={i} {...joke} delay={i * 0.08} />
            ))}
            <TypingIndicator />
          </div>
        </motion.div>
      </motion.section>

      {/* ===== CHAOS ARCHIVES — RIGHT SIDE ===== */}
      <motion.section className="mb-28 relative z-10 section-right" initial="hidden" whileInView="show" viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
        <motion.div variants={fadeRight}>
          <div className="flex items-center justify-end gap-3 mb-8">
            <div className="h-[1px] flex-1 max-w-32" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,68,102,0.3))' }} />
            <h3 className="text-lg text-gray-400 flex items-center gap-2" style={{ fontFamily: 'var(--font-bangers)', letterSpacing: '0.1em' }}><Flame size={18} /> CHAOS ARCHIVES</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {chaosContent.map((item, i) => (
              <motion.div key={i}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="glass-card p-7 relative overflow-hidden cursor-hover">
                <div className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ background: `linear-gradient(180deg, ${item.color}, transparent)`, boxShadow: `0 0 8px ${item.color}40` }} />
                <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(90deg, ${item.color}50, transparent)` }} />
                <div className="flex items-center justify-start mb-3 pl-3">
                  <span className="text-[10px] tracking-[0.2em] flex items-center gap-1.5" style={{ color: item.color }}>{item.icon}{item.vibe}</span>
                </div>
                <h4 className="text-xl text-white mb-2 pl-3" style={{ fontFamily: 'var(--font-bangers)' }}>{item.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed pl-3">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp} className="mt-8 glass-card p-6 border-t-2 border-[#FF4466] relative overflow-hidden group">
            <h4 className="text-xl text-white mb-5 flex items-center gap-2" style={{ fontFamily: 'var(--font-bangers)', letterSpacing: '0.05em' }}>
              <Bug size={18} color="#FF4466"/> ☣️ UNHINGED MOMENTS
            </h4>
            <div className="flex flex-col gap-3">
              {[
                'Started to roast each other and continued for 5 hours', 
                "Went to a friend's room for a small thing and ended up doing timepass for 4 hours", 
                'Binge watched the whole Dexter series'
              ].map((moment, idx) => (
                <div key={idx} className="flex gap-3 items-center text-sm text-gray-300 bg-black/20 px-4 py-3 rounded-lg cursor-hover hover:bg-white/5 transition-colors border border-white/5 group-hover:border-white/10">
                   <span className="text-[#FF4466] font-bold">→</span> {moment}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* ===== MEMORIES — LEFT SIDE ===== */}
      <motion.section className="relative z-10 section-left" initial="hidden" whileInView="show" viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}>
        <motion.div variants={fadeLeft}>
          <div className="flex items-center gap-3 mb-8">
            <h3 className="text-lg text-gray-400 flex items-center gap-2" style={{ fontFamily: 'var(--font-bangers)', letterSpacing: '0.1em' }}><Star size={18} /> CORE MEMORIES</h3>
            <div className="h-[1px] flex-1 max-w-32" style={{ background: 'linear-gradient(90deg, rgba(92,184,255,0.3), transparent)' }} />
          </div>
          <div className="grid gap-4">
            {memories.map((m, i) => (
              <motion.div key={i}
                variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}>
                <motion.div
                  whileHover={{ scale: 1.02, x: 6 }}
                  className="glass-card p-5 flex items-center gap-5 cursor-hover rounded-2xl rounded-bl-md">
                  <span className="text-2xl shrink-0">{m.emoji}</span>
                  <div className="flex-1">
                    <p className="text-sm text-gray-300">{m.text}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>
    </div>
  );
}

