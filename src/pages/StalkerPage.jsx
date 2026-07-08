import { motion } from 'framer-motion';
import GlitchText from '../components/GlitchText';
import { FloatingSpiders, FloatingWebs, SpiderMask } from '../components/SpiderSymbols';
import { GraduationCap, BookOpen, Landmark, Zap, Rocket, Globe, Code, Keyboard, Bug, Coffee, Moon, Monitor, Github, Linkedin, Mail, Search, FileCode2, MapPin, Download, Briefcase, Layers, Shield, Target } from 'lucide-react';

/* STALKER PAGE — "CONSPIRACY BOARD" style
   Layout: Origin right, Timeline left, Intel right, Tracking left */

const timeline = [
  { year: '2020', event: 'Completed 10th from Ideal English School — the origin story begins.', icon: <GraduationCap size={20} />, evidence: 'EXHIBIT A' },
  { year: '2022', event: 'Completed 12th from Vidyamandir Jr. College — leveled up.', icon: <BookOpen size={20} />, evidence: 'EXHIBIT B' },
  { year: '2022', event: 'Joined VJTI Mumbai — B.Tech Computer Engineering begins.', icon: <Landmark size={20} />, evidence: 'EXHIBIT C' },
  { year: '2024', event: 'Built LibertyLedger 2, became Core Member at Community of Coders.', icon: <Zap size={20} />, evidence: 'EXHIBIT D' },
  { year: '2025', event: 'Built Daan 2, SDE Intern at VJTI, Cybersecurity Research Intern.', icon: <Rocket size={20} />, evidence: 'EXHIBIT E' },
  { year: '2026', event: 'Final year — scaling skills, building the future.', icon: <Globe size={20} />, evidence: 'EXHIBIT F' },
];

const randomFacts = [
  { fact: 'Favorite Stack', value: 'MERN', icon: <Code size={28} /> },
  { fact: 'Tabs vs Spaces', value: 'Spaces', icon: <Keyboard size={28} /> },
  { fact: 'Debugging Style', value: 'Chaos + Logic', icon: <Bug size={28} /> },
  { fact: 'Coffee Intake', value: 'Necessary', icon: <Coffee size={28} /> },
  { fact: 'Sleep Cycle', value: 'Broken but functional', icon: <Moon size={28} /> },
  { fact: 'Favorite Tool', value: 'VS Code', icon: <Monitor size={28} /> },
];

const socials = [
  { name: 'GitHub', handle: 'Yuvraj2305', color: '#FF4466', icon: <Github size={20} />, url: 'https://github.com/Yuvraj2305' },
  { name: 'LinkedIn', handle: 'yuvraj-karmarkar', color: '#5CB8FF', icon: <Linkedin size={20} />, url: 'https://www.linkedin.com/in/yuvraj-karmarkar-124740276/' },
  { name: 'Email', handle: 'yuvrajykarmarakar23@gmail.com', color: '#FFD400', icon: <Mail size={20} />, url: 'mailto:yuvrajykarmarakar23@gmail.com' },
];

const education = [
  { level: '10th', school: 'Ideal English School', year: '2020', icon: <Landmark size={24} />, color: '#FF4466' },
  { level: '12th', school: 'Vidyamandir Jr. College', year: '2022', icon: <BookOpen size={24} />, color: '#5CB8FF' },
  { level: 'B.Tech CSE', school: 'VJTI Mumbai', year: '2022 – 2026', icon: <GraduationCap size={24} />, color: '#C084FC' },
];

const quickStats = [
  { label: 'Projects Built', value: '5+', icon: <Code size={18}/> },
  { label: 'Internships', value: '2', icon: <Briefcase size={18}/> },
  { label: 'Tech Stack', value: 'MERN', icon: <Layers size={18}/> },
  { label: 'Domains', value: 'Web + Security', icon: <Shield size={18}/> },
];

const fadeLeft = { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const fadeRight = { hidden: { opacity: 0, x: 40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };

function EvidenceTag({ label, color = '#FFD400' }) {
  return (
    <span className="text-[8px] tracking-[0.3em] px-2 py-0.5 rounded border uppercase"
      style={{ color, borderColor: `${color}60`, background: `${color}0A` }}>{label}</span>
  );
}

export default function StalkerPage() {
  return (
    <div className="min-h-screen pt-24 pb-24 relative overflow-hidden">
      <FloatingSpiders count={6} />
      <FloatingWebs count={3} />
      <div className="fixed inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 60% 15%, rgba(255,212,0,0.07) 0%, transparent 50%), radial-gradient(ellipse at 30% 70%, rgba(255,68,102,0.1) 0%, transparent 50%)' }} />

      {/* Red strings */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[{ rot: 12 }, { rot: -8 }, { rot: 15 }, { rot: -10 }].map((line, i) => (
          <motion.div key={i} className="absolute" style={{ left: `${5 + i * 25}%`, top: `${15 + i * 18}%`, width: '40%', height: 0, borderTop: '1px dashed rgba(255,68,102,0.08)', transformOrigin: 'left', transform: `rotate(${line.rot}deg)` }}
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1 + i * 0.3, duration: 1.5 }} />
        ))}
      </div>

      <motion.div className="absolute top-32 right-10 pointer-events-none hidden lg:block" style={{ opacity: 0.04 }}
        animate={{ rotate: [0, 3, -3, 0] }} transition={{ duration: 8, repeat: Infinity }}>
        <SpiderMask size={200} color="rgba(255,212,0,0.08)" />
      </motion.div>

      {/* Header — centered */}
      <motion.div className="text-center mb-20 px-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <motion.div className="flex items-center justify-center gap-2 mb-8">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
          </span>
          <span className="text-green-400 text-[10px] tracking-[0.2em] uppercase font-bold">Open to internships & opportunities</span>
        </motion.div>
        <div className="flex items-center justify-center gap-3 mb-4">
          <motion.div className="w-3 h-3 rounded-full" style={{ background: '#FF4466' }}
            animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
          <span className="text-[10px] tracking-[0.5em] text-gray-500 uppercase">RECORDING</span>
          <motion.div className="w-3 h-3 rounded-full" style={{ background: '#FF4466' }}
            animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }} />
        </div>
        <motion.span className="inline-flex items-center gap-2 text-[10px] tracking-[0.5em] mb-4 px-4 py-1.5 rounded-full uppercase "
          style={{ background: 'rgba(255,212,0,0.12)', border: '1px solid rgba(255,212,0,0.25)', color: '#FFD400' }}>
          <Search size={12} /> CASE FILE #004 — SURVEILLANCE ACTIVE
        </motion.span>
        <GlitchText text="SURVEILLANCE" className="text-5xl sm:text-7xl md:text-8xl text-white text-glow-yellow block" />
        <motion.div className="w-24 h-[2px] mx-auto mt-4 mb-3"
          style={{ background: 'linear-gradient(90deg, transparent, #FFD400, #FF4466, transparent)' }}
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5 }} />
        <p className="text-gray-400 text-sm mb-6 flex items-center justify-center gap-1.5">You found the secret files. <span className="text-comic-yellow flex items-center gap-1.5">Everything is connected. <Search size={14} /></span></p>
        <motion.div className="inline-block glass-card px-5 py-2 text-[10px] tracking-[0.3em] mb-8"
          style={{ color: '#FFD400', border: '1px solid rgba(255,212,0,0.2)' }}
          animate={{ boxShadow: ['0 0 0px rgba(255,212,0,0)', '0 0 25px rgba(255,212,0,0.12)', '0 0 0px rgba(255,212,0,0)'] }}
          transition={{ duration: 3, repeat: Infinity }}>
          ⚠️ CLASSIFIED — AUTHORIZED PERSONNEL ONLY
        </motion.div>
        
        <motion.div className="mt-2 text-center w-full flex justify-center">
          <motion.a 
            href="/Yuvraj_Resume.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full text-[11px] font-bold tracking-[0.2em] text-[#0A0F1E] bg-[#FFD400] hover:bg-white transition-colors cursor-hover shadow-[0_0_20px_rgba(255,212,0,0.3)]"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={16} strokeWidth={3} /> OBTAIN RESUME DATA
          </motion.a>
        </motion.div>
      </motion.div>

      {/* ===== ORIGIN STORY — RIGHT SIDE ===== */}
      <motion.section className="mb-28 relative z-10 section-right" initial="hidden" whileInView="show" viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
        <motion.div variants={fadeRight}>
          <div className="flex items-center justify-end gap-3 mb-8">
            <div className="h-[1px] flex-1 max-w-32" style={{ background: 'linear-gradient(90deg, transparent, rgba(192,132,252,0.3))' }} />
            <h3 className="text-lg text-gray-400 flex items-center gap-2" style={{ fontFamily: 'var(--font-bangers)', letterSpacing: '0.1em' }}><GraduationCap size={18} /> ORIGIN STORY</h3>
          </div>
          <div className="grid gap-6">
            {education.map((edu, i) => (
              <motion.div key={i} variants={fadeUp}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-card p-6 cursor-hover relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(90deg, ${edu.color}, transparent)` }} />
                <div className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ background: `linear-gradient(180deg, ${edu.color}, transparent)` }} />
                <div className="flex items-center gap-4 pl-3">
                  <span className="text-3xl">{edu.icon}</span>
                  <div>
                    <span className="text-sm tracking-[0.15em] block" style={{ color: edu.color }}>{edu.level}</span>
                    <p className="text-white text-base">{edu.school}</p>
                    <span className="text-[10px] text-gray-500 tracking-wider">{edu.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* ===== TIMELINE — LEFT SIDE ===== */}
      <motion.section className="mb-28 relative z-10 section-left" initial="hidden" whileInView="show" viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}>
        <motion.div variants={fadeLeft}>
          <div className="flex items-center gap-3 mb-8">
            <h3 className="text-lg text-gray-400 flex items-center gap-2" style={{ fontFamily: 'var(--font-bangers)', letterSpacing: '0.1em' }}><MapPin size={18} /> SUBJECT TIMELINE</h3>
            <div className="h-[1px] flex-1 max-w-32" style={{ background: 'linear-gradient(90deg, rgba(255,212,0,0.3), transparent)' }} />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
            {timeline.map((item, i) => (
              <motion.div key={i}
                variants={fadeUp}
                whileHover={{ rotate: 0, scale: 1.04, zIndex: 10 }}
                className={`glass-card p-5 cursor-hover relative ${i % 2 === 0 ? 'mt-0' : 'mt-6'}`}>
                <div className="absolute -top-1.5 left-4 w-3 h-3 rounded-full"
                  style={{ background: i % 2 === 0 ? '#FFD400' : '#FF4466', boxShadow: `0 0 10px ${i % 2 === 0 ? 'rgba(255,212,0,0.6)' : 'rgba(255,68,102,0.6)'}` }} />
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg " style={{ fontFamily: 'var(--font-bangers)', background: 'linear-gradient(135deg, #FFD400, #FF4466)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{item.year}</span>
                  <EvidenceTag label={item.evidence} />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg shrink-0">{item.icon}</span>
                  <p className="text-xs text-gray-300 leading-relaxed">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* ===== GATHERED INTEL — RIGHT SIDE ===== */}
      <motion.section className="mb-28 relative z-10 section-right" initial="hidden" whileInView="show" viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.05 } } }}>
        <motion.div variants={fadeRight}>
          <div className="flex items-center justify-end gap-3 mb-8">
            <div className="h-[1px] flex-1 max-w-32" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,68,102,0.3))' }} />
            <h3 className="text-lg text-gray-400 flex items-center gap-2" style={{ fontFamily: 'var(--font-bangers)', letterSpacing: '0.1em' }}><FileCode2 size={18} /> GATHERED INTEL</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-6">
             {quickStats.map((stat, i) => (
                <div key={i} className="glass-card p-4 rounded-lg flex items-center gap-4 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                   <div className="text-[#FFD400]">{stat.icon}</div>
                   <div>
                     <p className="text-white font-bold text-lg leading-tight">{stat.value}</p>
                     <p className="text-[9px] text-gray-500 uppercase tracking-widest">{stat.label}</p>
                   </div>
                </div>
             ))}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {randomFacts.map((item, i) => (
              <motion.div key={i}
                variants={fadeUp}
                whileHover={{ scale: 1.06, y: -6, zIndex: 10 }}
                className="glass-card p-6 text-center cursor-hover relative overflow-hidden">
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
                  style={{ background: i % 2 === 0 ? '#FF4466' : '#FFD400', boxShadow: `0 0 8px ${i % 2 === 0 ? 'rgba(255,68,102,0.5)' : 'rgba(255,212,0,0.5)'}` }} />
                <span className="text-3xl block mb-3 mt-1">{item.icon}</span>
                <p className="text-[9px] text-gray-500 mb-1 tracking-wider uppercase">{item.fact}</p>
                <p className="text-sm text-white ">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* ===== ACTIVE DIRECTIVES — LEFT SIDE ===== */}
      <motion.section className="mb-28 relative z-10 section-left" initial="hidden" whileInView="show" viewport={{ once: true }}>
        <motion.div variants={fadeLeft}>
          <div className="flex items-center gap-3 mb-8">
            <h3 className="text-lg text-gray-400 flex items-center gap-2" style={{ fontFamily: 'var(--font-bangers)', letterSpacing: '0.1em' }}><Target size={18} /> ACTIVE DIRECTIVES</h3>
            <div className="h-[1px] flex-1 max-w-32" style={{ background: 'linear-gradient(90deg, rgba(104,211,145,0.3), transparent)' }} />
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="glass-card p-6 border-t-2 border-[#68D391] relative overflow-hidden group hover:bg-white/5 transition-colors">
               <h4 className="text-[#68D391] text-xs tracking-widest uppercase mb-4 font-bold flex items-center gap-2"><Zap size={14}/> Current Focus</h4>
               <ul className="space-y-3">
                 <li className="text-sm text-gray-300 flex items-start gap-2"><span className="text-[#68D391] mt-1">▹</span> Cybersecurity</li>
                 <li className="text-sm text-gray-300 flex items-start gap-2"><span className="text-[#68D391] mt-1">▹</span> Exercise</li>
                 <li className="text-sm text-gray-300 flex items-start gap-2"><span className="text-[#68D391] mt-1">▹</span> Building new projects</li>
               </ul>
            </div>
            <div className="glass-card p-6 border-t-2 border-[#5CB8FF] relative overflow-hidden group hover:bg-white/5 transition-colors">
               <h4 className="text-[#5CB8FF] text-xs tracking-widest uppercase mb-4 font-bold flex items-center gap-2"><Search size={14}/> Looking For</h4>
               <ul className="space-y-3">
                 <li className="text-sm text-gray-300 flex items-start gap-2"><span className="text-[#5CB8FF] mt-1">▹</span> Full Stack Dev Roles</li>
                 <li className="text-sm text-gray-300 flex items-start gap-2"><span className="text-[#5CB8FF] mt-1">▹</span> Security-focused Projects</li>
                 <li className="text-sm text-gray-300 flex items-start gap-2"><span className="text-[#5CB8FF] mt-1">▹</span> Real-world Impactful Systems</li>
               </ul>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* ===== TRACKING — RIGHT SIDE ===== */}
      <motion.section className="relative z-10 section-right" initial="hidden" whileInView="show" viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}>
        <motion.div variants={fadeRight}>
          <div className="flex items-center justify-end gap-3 mb-8">
            <div className="h-[1px] flex-1 max-w-32" style={{ background: 'linear-gradient(90deg, transparent, rgba(192,132,252,0.3))' }} />
            <h3 className="text-lg text-gray-400 flex items-center gap-2" style={{ fontFamily: 'var(--font-bangers)', letterSpacing: '0.1em' }}><Zap size={18} /> TRACKING SIGNALS</h3>
          </div>
          <div className="grid gap-4">
            {socials.map((s, i) => (
              <motion.a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
                variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}
                whileHover={{ scale: 1.03, x: 6 }} whileTap={{ scale: 0.97 }}
                className="glass-card p-6 flex items-center gap-5 no-underline group cursor-hover relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ background: `linear-gradient(180deg, ${s.color}, transparent)`, boxShadow: `0 0 8px ${s.color}30` }} />
                <span className="text-2xl pl-2 shrink-0">{s.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm group-hover:text-spider-red transition-colors">{s.name}</p>
                  <p className="text-gray-500 text-xs truncate">{s.handle}</p>
                </div>
                <EvidenceTag label="TRACKED" color={s.color} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </motion.section>
    </div>
  );
}

