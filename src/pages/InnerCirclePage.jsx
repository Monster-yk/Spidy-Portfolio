import { motion } from 'framer-motion';
import GlitchText from '../components/GlitchText';
import { FloatingSpiders, FloatingWebs } from '../components/SpiderSymbols';
import { Skull, Frown, HelpCircle, Flame, Moon, Droplets, MessageSquare, Clock, Rocket, Coffee, Users, Unlock, Radio, Star, Bug, Volume2, ShieldAlert } from 'lucide-react';

/* INNER CIRCLE PAGE — "ENCRYPTED COMMS FREQUENCY // EARTH-42" */

const insideJokes = [
  { text: '"OMG I have died 5 times in this ride"', reaction: <Skull size={16} />, from: 'AGENT AKSHAD', side: 'right', timestamp: '03:14 AM' },
  { text: '"I\'ll never forget this moment in history"', reaction: <Frown size={16} />, from: 'AGENT PRATHEMESH', side: 'left', timestamp: '03:15 AM' },
  { text: '"Vypari ahhet ithe bolva tyanna"', reaction: <HelpCircle size={16} />, from: 'AGENT VENKATESH', side: 'right', timestamp: '03:18 AM' },
  { text: '"108 Litre anomaly recorded"', reaction: <Flame size={16} />, from: 'ANONYMOUS FREQUENCY', side: 'left', timestamp: '03:22 AM' },
];

const chaosContent = [
  { title: 'The All-Night Neural Sync', description: 'Conducted a 7-hour unscripted transmission covering astrophysics to completely absurd existential debates.', vibe: 'CHAOS: MAXIMUM', icon: <Moon size={14} />, color: '#FF0055' },
  { title: 'Pool Breach at 03:00', description: 'Zero-hesitation 3 AM pool dive with maximum chaos velocity. No explanation required.', vibe: 'CHAOS: LEGENDARY', icon: <Droplets size={14} />, color: '#00F0FF' },
  { title: 'Operation "Lord Tavera"', description: 'Traveled overloaded in a Tavera defying standard physics and spatial capacity.', vibe: 'CHAOS: ANOMALOUS', icon: <MessageSquare size={14} />, color: '#FFE600' },
  { title: 'Asset Recovery Odyssey', description: 'Friends misrouted gear across city coordinates, triggering a full-scale tactical retrieval mission.', vibe: 'CHAOS: INFINITE', icon: <Clock size={14} />, color: '#9900FF' },
];

const memories = [
  { text: 'Annual cross-country expeditions with the core syndicate', icon: <Rocket size={20} className="text-[#FF0055]" /> },
  { text: 'Shattered the notorious curse of 14 during high-stakes cards night', icon: <Coffee size={20} className="text-[#00F0FF]" /> },
  { text: 'Unironic cinema night with the brotherhood', icon: <Users size={20} className="text-[#FFE600]" /> },
  { text: 'Legendary anime arcs that altered neural chemistry permanently', icon: <Unlock size={20} className="text-[#9900FF]" /> },
];

const fadeLeft = { hidden: { opacity: 0, x: -35 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };
const fadeRight = { hidden: { opacity: 0, x: 35 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };
const fadeUp = { hidden: { opacity: 0, y: 25 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } };

function CommsTransmission({ text, reaction, from, side, timestamp, delay = 0 }) {
  const isLeft = side === 'left';
  return (
    <motion.div
      className={`flex ${isLeft ? 'justify-start' : 'justify-end'} mb-4`}
      initial={{ opacity: 0, x: isLeft ? -25 : 25, scale: 0.95 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4, type: 'spring' }}
    >
      <div
        className={`max-w-[85%] sm:max-w-[65%] p-5 rounded-2xl glass-card relative cursor-hover group ${
          isLeft ? 'border-l-2 border-[#FF0055]' : 'border-r-2 border-[#00F0FF]'
        }`}
      >
        <div className="flex items-center justify-between mb-2 gap-4">
          <span
            className="text-[10px] font-mono tracking-widest font-bold block"
            style={{ color: isLeft ? '#FF0055' : '#00F0FF' }}
          >
            {from}
          </span>
          <span className="text-[9px] font-mono text-gray-400">{timestamp}</span>
        </div>

        <p className="text-sm text-gray-200 leading-relaxed font-sans font-medium">{text}</p>

        <div className="mt-3 flex items-center justify-between pt-2 border-t border-white/5">
          <div className="flex items-center gap-1.5 text-gray-400 text-xs">
            <Volume2 size={12} className="text-cyan-400" />
            <span className="text-[9px] font-mono tracking-wider">AUDIO DECRYPTED</span>
          </div>
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs">
            {reaction}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function InnerCirclePage() {
  return (
    <div className="min-h-screen pt-24 pb-24 relative overflow-hidden">
      <FloatingSpiders count={4} />
      <FloatingWebs count={2} />
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 20%, rgba(153,0,255,0.12) 0%, transparent 50%), radial-gradient(ellipse at 30% 70%, rgba(255,0,85,0.08) 0%, transparent 50%)',
        }}
      />

      {/* Header */}
      <motion.div className="text-center mb-20 px-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-purple-500/30 bg-purple-950/20 text-purple-300 text-[10px] font-mono tracking-widest uppercase mb-4">
          <Radio size={12} className="animate-pulse text-purple-400" />
          <span>EARTH-42 // ENCRYPTED COMMS CHANNEL</span>
        </div>

        <GlitchText text="INNER CIRCLE" className="text-5xl sm:text-7xl md:text-8xl text-white text-glow-purple block font-black" />

        <motion.div
          className="w-32 h-[2px] mx-auto mt-4 mb-4"
          style={{ background: 'linear-gradient(90deg, transparent, #9900FF, #FF0055, transparent)' }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5 }}
        />

        <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed font-sans">
          Decrypted transmissions, tactical squad banter, unhinged chronicles, and core memories.
        </p>
      </motion.div>

      {/* ===== DECRYPTED TRANSMISSIONS ===== */}
      <motion.section className="mb-28 relative z-10 section-left">
        <motion.div variants={fadeLeft} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <div className="flex items-center gap-3 mb-8">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
              <Radio size={22} className="text-purple-400" /> INTERCEPTED <span className="gradient-text-multi">TRANSMISSIONS</span>
            </h3>
          </div>

          <div className="space-y-4">
            {insideJokes.map((joke, i) => (
              <CommsTransmission key={i} {...joke} delay={i * 0.08} />
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* ===== CHAOS ARCHIVES ===== */}
      <motion.section
        className="mb-28 relative z-10 section-right"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div variants={fadeRight}>
          <div className="flex items-center justify-end gap-3 mb-8">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
              <Flame size={22} className="text-[#FF0055]" /> CHAOS <span className="gradient-text-red">ARCHIVES</span>
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {chaosContent.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -6, borderColor: item.color }}
                className="glass-card p-7 rounded-2xl relative overflow-hidden cursor-hover border border-white/10"
              >
                <div
                  className="absolute left-0 top-0 bottom-0 w-[3px]"
                  style={{ background: `linear-gradient(180deg, ${item.color}, transparent)`, boxShadow: `0 0 10px ${item.color}` }}
                />

                <div className="flex items-center justify-start mb-3 pl-3">
                  <span
                    className="text-[10px] font-mono tracking-widest font-bold flex items-center gap-1.5"
                    style={{ color: item.color }}
                  >
                    {item.icon} {item.vibe}
                  </span>
                </div>

                <h4 className="text-2xl font-bold text-white mb-2 pl-3 tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                  {item.title}
                </h4>

                <p className="text-sm text-gray-400 leading-relaxed pl-3 font-sans">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Unhinged Moments Module */}
          <motion.div variants={fadeUp} className="mt-8 glass-card p-7 rounded-2xl border border-red-500/30 relative overflow-hidden">
            <h4
              className="text-xl font-bold text-white mb-5 flex items-center gap-2 tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <ShieldAlert size={20} className="text-[#FF0055]" /> CLASSIFIED // UNHINGED SYNDICATE MOMENTS
            </h4>

            <div className="flex flex-col gap-3 font-sans">
              {[
                'Engaged in a relentless 5-hour continuous tactical roast battle with zero survivors.',
                "Embarked on a quick 5-minute dorm query; evolved into an accidental 4-hour philosophical session.",
                'Marathoned the entire Dexter investigative series in single uninterrupted hyper-focus.',
              ].map((moment, idx) => (
                <div
                  key={idx}
                  className="flex gap-3 items-center text-sm text-gray-300 bg-white/5 px-4 py-3.5 rounded-xl border border-white/5 hover:border-cyan-500/30 transition-colors"
                >
                  <span className="text-[#FF0055] font-mono font-bold">➔</span>
                  <span>{moment}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* ===== CORE MEMORIES ===== */}
      <motion.section
        className="relative z-10 section-left"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}
      >
        <motion.div variants={fadeLeft}>
          <div className="flex items-center gap-3 mb-8">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
              <Star size={22} className="text-yellow-400" /> CANON <span className="gradient-text-cyan">MEMORIES</span>
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {memories.map((m, i) => (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}
                whileHover={{ x: 6 }}
                className="glass-card p-5 flex items-center gap-4 rounded-xl border border-white/10"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-white/5 border border-white/10 shrink-0">
                  {m.icon}
                </div>
                <p className="text-sm text-gray-300 font-sans font-medium">{m.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>
    </div>
  );
}


