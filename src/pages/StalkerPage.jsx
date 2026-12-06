import { motion } from 'framer-motion';
import GlitchText from '../components/GlitchText';
import { FloatingSpiders, FloatingWebs, SpiderMask } from '../components/SpiderSymbols';
import { GraduationCap, BookOpen, Landmark, Zap, Rocket, Globe, Code, Keyboard, Bug, Coffee, Moon, Monitor, Github, Linkedin, Mail, Search, FileCode2, MapPin, Download, Briefcase, Layers, Shield, Target, Radio, Compass } from 'lucide-react';

/* STALKER PAGE — "SPIDER-SOCIETY DATABASE // EARTH-2099" */

const timeline = [
  { year: '2020', event: 'Graduated 10th from Ideal English School — First foundational neural spark.', icon: <GraduationCap size={18} />, evidence: 'CANON EVENT 01' },
  { year: '2022', event: 'Completed 12th from Vidyamandir Jr. College — Quantitative leveling.', icon: <BookOpen size={18} />, evidence: 'CANON EVENT 02' },
  { year: '2022', event: 'Admitted to VJTI Mumbai — B.Tech Computer Engineering journey initiated.', icon: <Landmark size={18} />, evidence: 'CANON EVENT 03' },
  { year: '2024', event: 'Architected LibertyLedger, elected Core Member at Community of Coders (CoC).', icon: <Zap size={18} />, evidence: 'CANON EVENT 04' },
  { year: '2025', event: 'Shipped Daan Platform, completed SDE & Cybersecurity Research Internships at VJTI.', icon: <Rocket size={18} />, evidence: 'CANON EVENT 05' },
  { year: '2026', event: 'Final Graduation Milestone — Scaling distributed systems across the multiverse.', icon: <Globe size={18} />, evidence: 'CANON EVENT 06' },
];

const randomFacts = [
  { fact: 'Preferred Architecture', value: 'MERN Stack', icon: <Code size={24} />, color: '#00F0FF' },
  { fact: 'Indentation Standard', value: 'Spaces (2)', icon: <Keyboard size={24} />, color: '#FF0055' },
  { fact: 'Debugging Protocol', value: 'GDB + Binary Disassembly', icon: <Bug size={24} />, color: '#FFE600' },
  { fact: 'Cognitive Fuel', value: 'Espresso Concentrate', icon: <Coffee size={24} />, color: '#9900FF' },
  { fact: 'Active Patrol Hours', value: '22:00 – 04:00 AM', icon: <Moon size={24} />, color: '#5CB8FF' },
  { fact: 'Primary Terminal IDE', value: 'VS Code + Neovim', icon: <Monitor size={24} />, color: '#00F0FF' },
];

const socials = [
  { name: 'GitHub Syndicate', handle: 'Yuvraj2305', color: '#00F0FF', icon: <Github size={20} />, url: 'https://github.com/Yuvraj2305' },
  { name: 'LinkedIn Professional Grid', handle: 'yuvraj-karmarkar', color: '#5CB8FF', icon: <Linkedin size={20} />, url: 'https://www.linkedin.com/in/yuvraj-karmarkar-124740276/' },
  { name: 'Secure Email Transmission', handle: 'yuvrajykarmarakar23@gmail.com', color: '#FFE600', icon: <Mail size={20} />, url: 'mailto:yuvrajykarmarakar23@gmail.com' },
];

const education = [
  { level: 'Secondary SSC', school: 'Ideal English School', year: '2020', icon: <Landmark size={20} />, color: '#FF0055' },
  { level: 'Higher Secondary HSC', school: 'Vidyamandir Jr. College', year: '2022', icon: <BookOpen size={20} />, color: '#00F0FF' },
  { level: 'B.Tech Computer Engineering', school: 'VJTI Mumbai (Veermata Jijabai Technological Institute)', year: '2022 – 2026', icon: <GraduationCap size={20} />, color: '#9900FF' },
];

const quickStats = [
  { label: 'Deployed Systems', value: '5+ Repos', icon: <Code size={18} /> },
  { label: 'Verified Internships', value: '2 Roles', icon: <Briefcase size={18} /> },
  { label: 'Core Specialization', value: 'Full-Stack SDE', icon: <Layers size={18} /> },
  { label: 'Domain Defense', value: 'Web + Cyber Security', icon: <Shield size={18} /> },
];

const fadeLeft = { hidden: { opacity: 0, x: -35 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };
const fadeRight = { hidden: { opacity: 0, x: 35 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };
const fadeUp = { hidden: { opacity: 0, y: 25 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } };

function CanonTag({ label, color = '#FFE600' }) {
  return (
    <span
      className="text-[9px] font-mono tracking-widest px-2.5 py-0.5 rounded border uppercase font-bold"
      style={{ color, borderColor: `${color}60`, background: `${color}15` }}
    >
      {label}
    </span>
  );
}

export default function StalkerPage() {
  return (
    <div className="min-h-screen pt-24 pb-24 relative overflow-hidden">
      <FloatingSpiders count={6} />
      <FloatingWebs count={3} />
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 60% 15%, rgba(255,230,0,0.08) 0%, transparent 50%), radial-gradient(ellipse at 30% 70%, rgba(255,0,85,0.08) 0%, transparent 50%)',
        }}
      />

      <motion.div
        className="absolute top-32 right-10 pointer-events-none hidden lg:block"
        style={{ opacity: 0.05 }}
        animate={{ rotate: [0, 4, -4, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      >
        <SpiderMask size={240} color="#FFE600" />
      </motion.div>

      {/* Header */}
      <motion.div className="text-center mb-20 px-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
          </span>
          <span className="text-cyan-400 text-xs font-mono tracking-widest uppercase font-bold">
            SPIDER-SOCIETY MULTIVERSE DATABASE // EARTH-2099
          </span>
        </div>

        <GlitchText text="SURVEILLANCE INTEL" className="text-5xl sm:text-7xl md:text-8xl text-white text-glow-yellow block font-black" />

        <motion.div
          className="w-32 h-[2px] mx-auto mt-4 mb-4"
          style={{ background: 'linear-gradient(90deg, transparent, #FFE600, #FF0055, transparent)' }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5 }}
        />

        <p className="text-gray-400 text-sm max-w-xl mx-auto mb-6 leading-relaxed font-sans">
          All canonical events, academic origins, telemetry stats, and multiverse signal trackers documented.
        </p>

        <div className="mt-4 flex justify-center">
          <motion.a
            href="/Yuvraj_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-mono font-bold tracking-[0.2em] text-[#05070E] bg-[#FFE600] hover:bg-white transition-all cursor-hover shadow-[0_0_30px_rgba(255,230,0,0.35)]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={16} strokeWidth={2.5} /> EXTRACT DOSSIER INTEL
          </motion.a>
        </div>
      </motion.div>

      {/* ===== ORIGIN STORY ===== */}
      <motion.section
        className="mb-28 relative z-10 section-right"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      >
        <motion.div variants={fadeRight}>
          <div className="flex items-center justify-end gap-3 mb-8">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
              <GraduationCap size={22} className="text-purple-400" /> ACADEMIC <span className="gradient-text-multi">ORIGINS</span>
            </h3>
          </div>

          <div className="grid gap-4">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -4, scale: 1.01 }}
                className="glass-card p-6 rounded-2xl cursor-hover relative overflow-hidden border border-white/10"
              >
                <div
                  className="absolute left-0 top-0 bottom-0 w-[3px]"
                  style={{ background: `linear-gradient(180deg, ${edu.color}, transparent)`, boxShadow: `0 0 10px ${edu.color}` }}
                />

                <div className="flex items-center gap-4 pl-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-white"
                    style={{ background: `${edu.color}15`, border: `1px solid ${edu.color}35` }}
                  >
                    {edu.icon}
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-mono tracking-widest font-bold block" style={{ color: edu.color }}>
                      {edu.level}
                    </span>
                    <p className="text-white text-base font-bold font-sans mt-0.5">{edu.school}</p>
                    <span className="text-[10px] font-mono text-gray-400 tracking-wider">{edu.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* ===== CANON EVENT TIMELINE ===== */}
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
              <MapPin size={22} className="text-[#FFE600]" /> CANON <span className="gradient-text-red">TIMELINE</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ scale: 1.03, borderColor: '#FFE600' }}
                className="glass-card p-6 rounded-2xl cursor-hover relative border border-white/10 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-black font-mono gradient-text-red">{item.year}</span>
                  <CanonTag label={item.evidence} />
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-white/5 text-cyan-400 shrink-0 mt-0.5">{item.icon}</div>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* ===== GATHERED INTEL & STATS ===== */}
      <motion.section
        className="mb-28 relative z-10 section-right"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.05 } } }}
      >
        <motion.div variants={fadeRight}>
          <div className="flex items-center justify-end gap-3 mb-8">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
              <FileCode2 size={22} className="text-cyan-400" /> TELEMETRY &amp; <span className="gradient-text-cyan">RECON INTEL</span>
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {quickStats.map((stat, i) => (
              <div
                key={i}
                className="glass-card p-4 rounded-xl flex items-center gap-3 border border-white/10 bg-white/5"
              >
                <div className="text-cyan-400">{stat.icon}</div>
                <div>
                  <p className="text-white font-bold font-mono text-base leading-tight">{stat.value}</p>
                  <p className="text-[9px] text-gray-400 font-mono uppercase tracking-widest">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {randomFacts.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ scale: 1.05, y: -4 }}
                className="glass-card p-6 text-center rounded-2xl cursor-hover relative overflow-hidden border border-white/10"
              >
                <div
                  className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-3 text-white"
                  style={{ background: `${item.color}15`, border: `1px solid ${item.color}35` }}
                >
                  {item.icon}
                </div>
                <p className="text-[10px] font-mono text-gray-400 mb-1 tracking-wider uppercase">{item.fact}</p>
                <p className="text-sm font-bold text-white font-sans">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* ===== ACTIVE DIRECTIVES ===== */}
      <motion.section className="mb-28 relative z-10 section-left" initial="hidden" whileInView="show" viewport={{ once: true }}>
        <motion.div variants={fadeLeft}>
          <div className="flex items-center gap-3 mb-8">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
              <Target size={22} className="text-[#00F0FF]" /> ACTIVE <span className="gradient-text-multi">DIRECTIVES</span>
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 font-sans">
            <div className="glass-card p-7 rounded-2xl border-t-2 border-cyan-400 relative overflow-hidden">
              <h4 className="text-cyan-400 text-xs font-mono tracking-widest uppercase mb-4 font-bold flex items-center gap-2">
                <Zap size={14} /> CURRENT RESEARCH &amp; CADENCE
              </h4>
              <ul className="space-y-3">
                <li className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="text-cyan-400 font-bold">▹</span> Reverse engineering & binary analysis
                </li>
                <li className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="text-cyan-400 font-bold">▹</span> High-throughput distributed web systems
                </li>
                <li className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="text-cyan-400 font-bold">▹</span> Continuous athletic training & fitness
                </li>
              </ul>
            </div>

            <div className="glass-card p-7 rounded-2xl border-t-2 border-[#FF0055] relative overflow-hidden">
              <h4 className="text-[#FF0055] text-xs font-mono tracking-widest uppercase mb-4 font-bold flex items-center gap-2">
                <Search size={14} /> COLLABORATION TARGETS
              </h4>
              <ul className="space-y-3">
                <li className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="text-[#FF0055] font-bold">▹</span> Full-Stack SDE & Systems Engineering Roles
                </li>
                <li className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="text-[#FF0055] font-bold">▹</span> Security-focused Infrastructure Engineering
                </li>
                <li className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="text-[#FF0055] font-bold">▹</span> High-impact products solving critical challenges
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* ===== TRACKING SIGNALS ===== */}
      <motion.section
        className="relative z-10 section-right"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}
      >
        <motion.div variants={fadeRight}>
          <div className="flex items-center justify-end gap-3 mb-8">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
              <Radio size={22} className="text-cyan-400" /> QUANTUM <span className="gradient-text-cyan">SIGNALS</span>
            </h3>
          </div>

          <div className="grid gap-4">
            {socials.map((s) => (
              <motion.a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}
                whileHover={{ scale: 1.02, x: 6 }}
                whileTap={{ scale: 0.98 }}
                className="glass-card p-6 rounded-2xl flex items-center gap-5 no-underline group cursor-hover relative overflow-hidden border border-white/10"
              >
                <div
                  className="absolute left-0 top-0 bottom-0 w-[3px]"
                  style={{ background: `linear-gradient(180deg, ${s.color}, transparent)`, boxShadow: `0 0 10px ${s.color}` }}
                />
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white"
                  style={{ background: `${s.color}15`, border: `1px solid ${s.color}35` }}
                >
                  {s.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-base font-bold font-sans group-hover:text-cyan-400 transition-colors">
                    {s.name}
                  </p>
                  <p className="text-gray-400 text-xs font-mono truncate">{s.handle}</p>
                </div>
                <CanonTag label="ONLINE" color={s.color} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </motion.section>
    </div>
  );
}


