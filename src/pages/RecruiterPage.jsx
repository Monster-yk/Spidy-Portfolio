import { motion } from 'framer-motion';
import GlitchText from '../components/GlitchText';
import { FloatingSpiders, SpiderMask } from '../components/SpiderSymbols';
import { Code, Blocks, Database, Wrench, Download, Github, Linkedin, Mail, ExternalLink, ShieldCheck, Terminal, Cpu, CheckCircle2 } from 'lucide-react';

/* RECRUITER PAGE — "TACTICAL MISSION DOSSIER" // EARTH-1610 */

const skillCategories = [
  {
    label: 'Core Languages',
    color: '#FF0055',
    icon: <Code size={22} />,
    skills: ['C/C++', 'Python', 'JavaScript (ES6+)', 'HTML5/CSS3'],
  },
  {
    label: 'Frameworks & Architecture',
    color: '#00F0FF',
    icon: <Blocks size={22} />,
    skills: ['React.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'Redux Toolkit'],
  },
  {
    label: 'Databases & Storage',
    color: '#0070F3',
    icon: <Database size={22} />,
    skills: ['MongoDB', 'MySQL', 'Aggregation Pipelines', 'Relational Schemas'],
  },
  {
    label: 'Security, Reverse Engineering & Tools',
    color: '#9900FF',
    icon: <Wrench size={22} />,
    skills: ['Burp Suite', 'Ghidra', 'IDA Pro', 'JWT Auth & RBAC', 'REST APIs', 'Git & CI/CD', 'VS Code'],
  },
];

const projects = [
  {
    title: 'Daan Platform',
    category: 'FULL-STACK SDE // MERN',
    description: 'High-performance social donation and community volunteering engine with optimized aggregation pipelines and robust state management.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Redux Toolkit'],
    highlights: ['+35% Faster API Latency', '+25% User Conversion', '-40% Auth Exceptions'],
    learned: 'Engineered high-throughput aggregate pipelines for complex multi-model relational queries.',
    status: 'DEPLOYED & OPERATIONAL',
    statusColor: '#00F0FF',
    link: 'https://github.com/Monster-yk/Daan',
  },
  {
    title: 'LibertyLedger System',
    category: 'LEGAL-TECH // RULE ENGINE',
    description: 'Automated legal case evaluation and bail eligibility assessment platform driven by complex rule-engine decision trees.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Rule Engine'],
    highlights: ['+40% Case Processing Velocity', '+30% Decision Accuracy', 'Led Team of 6 Engineers'],
    learned: 'Designed dynamic evaluation trees capable of parsing intricate statutory conditions.',
    status: 'OPERATIONAL',
    statusColor: '#00F0FF',
    link: 'https://github.com/Tej-A5/Bail-',
  },
];

const experience = [
  {
    company: 'VJTI Mumbai',
    role: 'Software Development Engineer Intern',
    duration: 'May 2025 – Jul 2025',
    color: '#FF0055',
    bullets: [
      'Architected 3 production MERN web portals (Leave Management, PhD Review Pipelines, Real-time Attendance).',
      'Served 500+ active users across departmental faculties with zero downtime.',
      'Optimized administrative throughput, slashing approval processing duration by 66%.',
      'Implemented enterprise JWT authentication paired with 5-tier Role-Based Access Control (RBAC).',
    ],
  },
  {
    company: 'Center of Excellence in CNDS, VJTI',
    role: 'Cybersecurity Research Intern',
    duration: 'Jan 2025 – Feb 2025',
    color: '#9900FF',
    bullets: [
      'Reverse-engineered 15+ complex Windows binaries and executables using Ghidra & IDA Pro.',
      'Identified 8 local privilege escalation vectors and architectural bypasses.',
      'Documented and patched 12 critical vulnerability surfaces.',
    ],
  },
];

const leadership = {
  title: 'Core Technical Member — Community of Coders (CoC), VJTI',
  bullets: [
    'Spearheaded and organized 3 collegiate algorithmic contests with 100+ active competitive participants.',
    'Mentored junior development teams in web architecture and version control best practices.',
  ],
};

const fadeUp = { hidden: { opacity: 0, y: 25 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } };
const fadeLeft = { hidden: { opacity: 0, x: -35 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };
const fadeRight = { hidden: { opacity: 0, x: 35 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };

function TechBadge({ label, color = '#FF0055' }) {
  return (
    <div
      className="inline-flex items-center gap-1.5 px-3.5 py-1 text-[10px] font-mono tracking-[0.25em] uppercase rounded-t-md relative z-10"
      style={{ background: `${color}15`, color, border: `1px solid ${color}40`, borderBottom: 'none' }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
      {label}
    </div>
  );
}

function StatusStamp({ text, color = '#00F0FF' }) {
  return (
    <div
      className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest px-3 py-1 rounded border uppercase"
      style={{ color, borderColor: `${color}50`, background: `${color}10` }}
    >
      <ShieldCheck size={13} />
      <span>{text}</span>
    </div>
  );
}

export default function RecruiterPage() {
  return (
    <div className="min-h-screen pt-24 pb-24 relative overflow-hidden">
      <FloatingSpiders count={5} />
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 25% 20%, rgba(255,0,85,0.12) 0%, transparent 50%), radial-gradient(ellipse at 75% 70%, rgba(0,240,255,0.08) 0%, transparent 50%)',
        }}
      />

      <motion.div
        className="absolute top-40 right-12 pointer-events-none hidden lg:block"
        style={{ opacity: 0.05 }}
        animate={{ rotate: [0, 4, -4, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      >
        <SpiderMask size={220} color="#FF0055" />
      </motion.div>

      {/* DOSSIER HEADER */}
      <motion.div className="text-center mb-20 px-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="text-[10px] font-mono tracking-[0.3em] text-cyan-400 uppercase">
            [SECTOR: EARTH-1610 // RECONNAISSANCE DOSSIER]
          </span>
        </div>

        <GlitchText text="MISSION FILES" className="text-5xl sm:text-7xl md:text-8xl text-white text-glow-red block font-black" />

        <motion.div
          className="w-32 h-[2px] mx-auto mt-4 mb-4"
          style={{ background: 'linear-gradient(90deg, transparent, #FF0055, #00F0FF, transparent)' }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5 }}
        />

        <p className="text-gray-400 text-sm max-w-xl mx-auto mb-8 leading-relaxed font-sans">
          Verified technical capabilities, full-stack architectural records, and real-world system deployments.
        </p>

        {/* Action Badges & Resume */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
          <motion.a
            href="/Yuvraj_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-mono font-bold tracking-[0.2em] text-white uppercase cursor-hover overflow-hidden relative shadow-[0_0_25px_rgba(255,0,85,0.4)] border border-white/20"
            style={{ background: 'linear-gradient(135deg, #FF0055, #9900FF)' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={15} strokeWidth={2.5} />
            <span>EXTRACT DOSSIER (RESUME)</span>
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/yuvraj-karmarkar-124740276/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-mono tracking-wider text-gray-300 hover:text-white glass-card border border-cyan-500/30 cursor-hover"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Linkedin size={15} className="text-cyan-400" />
            <span>LinkedIn</span>
          </motion.a>

          <motion.a
            href="https://github.com/Yuvraj2305"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-mono tracking-wider text-gray-300 hover:text-white glass-card border border-white/10 cursor-hover"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={15} />
            <span>GitHub</span>
          </motion.a>

          <motion.a
            href="mailto:yuvrajykarmarakar23@gmail.com"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-mono tracking-wider text-gray-300 hover:text-white glass-card border border-yellow-500/30 cursor-hover"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Mail size={15} className="text-yellow-400" />
            <span>Direct Transmission</span>
          </motion.a>
        </div>
      </motion.div>

      {/* ===== FILE 001: TECHNICAL ARSENAL ===== */}
      <motion.section
        className="mb-28 relative z-10 section-left"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.div variants={fadeLeft}>
          <TechBadge label="SECTOR 01 // TECHNICAL ARSENAL" color="#FF0055" />
          <div className="glass-card p-8 sm:p-10 relative overflow-hidden border-t-2 border-[#FF0055]">
            <div className="flex items-center justify-between mb-6">
              <StatusStamp text="VERIFIED CAPABILITIES" color="#00F0FF" />
              <span className="text-[10px] font-mono text-gray-400 tracking-wider">MERN + SECURITY ENGINES</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 mt-4">
              {skillCategories.map((cat) => (
                <motion.div
                  key={cat.label}
                  variants={fadeUp}
                  className="p-5 rounded-xl relative overflow-hidden backdrop-blur-md"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{ background: `linear-gradient(90deg, ${cat.color}, transparent)` }}
                  />
                  <div className="flex items-center gap-2.5 mb-4">
                    <span style={{ color: cat.color }}>{cat.icon}</span>
                    <span className="text-xs font-mono tracking-widest uppercase font-semibold text-white">
                      {cat.label}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ scale: 1.06, y: -2 }}
                        className="text-xs font-mono px-3 py-1.5 rounded-lg cursor-hover transition-colors"
                        style={{
                          background: `${cat.color}10`,
                          border: `1px solid ${cat.color}30`,
                          color: '#FFFFFF',
                        }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* ===== FILE 002: DEPLOYED OPERATIONS (PROJECTS) ===== */}
      <motion.section
        className="mb-28 relative z-10 section-right"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      >
        <motion.div variants={fadeRight}>
          <div className="flex justify-end">
            <TechBadge label="SECTOR 02 // ACTIVE TACTICAL MISSIONS" color="#00F0FF" />
          </div>
          <div className="glass-card p-8 sm:p-10 relative border-t-2 border-[#00F0FF]">
            <div className="flex items-center justify-between mb-8">
              <StatusStamp text="PRODUCTION READY" color="#FF0055" />
              <span className="text-[10px] font-mono text-gray-400 tracking-wider">
                {projects.length} VERIFIED REPOSITORIES
              </span>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {projects.map((p) => (
                <motion.a
                  key={p.title}
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={fadeUp}
                  whileHover={{ y: -6, borderColor: 'rgba(0,240,255,0.4)' }}
                  className="p-6 rounded-xl cursor-hover relative overflow-hidden no-underline block glass-card border border-white/10"
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{ background: `linear-gradient(90deg, ${p.statusColor}, transparent)` }}
                  />

                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-[9px] font-mono tracking-widest px-2.5 py-1 rounded"
                      style={{ color: p.statusColor, background: `${p.statusColor}15`, border: `1px solid ${p.statusColor}30` }}
                    >
                      {p.category}
                    </span>
                    <ExternalLink size={14} className="text-gray-400 hover:text-white transition-colors" />
                  </div>

                  <h4
                    className="text-2xl font-bold text-white mb-2 tracking-tight"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {p.title}
                  </h4>

                  <p className="text-sm text-gray-400 mb-4 leading-relaxed font-sans">{p.description}</p>

                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {p.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded font-semibold text-cyan-300"
                        style={{ background: 'rgba(0,240,255,0.1)', border: '1px solid rgba(0,240,255,0.25)' }}
                      >
                        ⚡ {h}
                      </span>
                    ))}
                  </div>

                  {p.learned && (
                    <div className="mb-5 pl-3 border-l-2 border-cyan-400 text-xs text-gray-400 leading-relaxed font-mono">
                      "{p.learned}"
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono px-2.5 py-1 rounded bg-white/5 border border-white/10 text-gray-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* ===== FILE 003: FIELD EXPERIENCE ===== */}
      <motion.section
        className="mb-28 relative z-10 section-left"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div variants={fadeLeft}>
          <TechBadge label="SECTOR 03 // FIELD EXPERIENCE RECORDS" color="#FFE600" />
          <div className="glass-card p-8 sm:p-10 relative border-t-2 border-[#FFE600]">
            <div className="flex items-center justify-between mb-6">
              <StatusStamp text="ENGINEERING CADENCE" color="#FFE600" />
              <span className="text-[10px] font-mono text-gray-400 tracking-wider">
                {experience.length} OPERATIONAL ASSIGNMENTS
              </span>
            </div>

            <div className="grid gap-6">
              {experience.map((exp, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  whileHover={{ x: 6 }}
                  className="p-6 rounded-xl relative overflow-hidden glass-card border border-white/5"
                >
                  <div
                    className="absolute left-0 top-0 bottom-0 w-[3px]"
                    style={{ background: `linear-gradient(180deg, ${exp.color}, transparent)`, boxShadow: `0 0 10px ${exp.color}50` }}
                  />
                  <div className="pl-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <h4 className="text-xl font-bold text-white tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                        {exp.role}
                      </h4>
                      <span
                        className="text-[10px] font-mono tracking-widest px-2.5 py-1 rounded"
                        style={{ color: exp.color, background: `${exp.color}15`, border: `1px solid ${exp.color}30` }}
                      >
                        {exp.duration}
                      </span>
                    </div>
                    <p className="text-sm font-mono mb-4 text-cyan-400 font-semibold">{exp.company}</p>
                    <div className="space-y-2.5">
                      {exp.bullets.map((b) => (
                        <div key={b} className="flex items-start gap-2.5 text-sm text-gray-300 leading-relaxed font-sans">
                          <CheckCircle2 size={15} style={{ color: exp.color }} className="shrink-0 mt-1" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* ===== FILE 004: LEADERSHIP & COMMUNITY ===== */}
      <motion.section
        className="mb-12 relative z-10 section-right"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}
      >
        <motion.div variants={fadeRight}>
          <div className="flex justify-end">
            <TechBadge label="SECTOR 04 // LEADERSHIP" color="#9900FF" />
          </div>
          <div className="glass-card p-8 sm:p-10 relative border-t-2 border-[#9900FF]">
            <div className="p-6 rounded-xl relative overflow-hidden glass-card border border-white/5">
              <div
                className="absolute left-0 top-0 bottom-0 w-[3px]"
                style={{ background: 'linear-gradient(180deg, #9900FF, transparent)' }}
              />
              <div className="pl-4">
                <h4 className="text-xl font-bold text-white mb-4 tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                  {leadership.title}
                </h4>
                <div className="space-y-3">
                  {leadership.bullets.map((b) => (
                    <div key={b} className="flex items-center gap-2.5 text-sm text-gray-300 font-sans">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9900FF] shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* ===== OPERATIONAL STATUS & DISPATCH CTA ===== */}
      <motion.section
        className="mt-16 px-6 relative z-10 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div
          className="glass-card p-8 sm:p-10 text-center relative overflow-hidden border border-[#FF0055]/30"
          style={{
            background: 'linear-gradient(135deg, rgba(255,0,85,0.06), rgba(0,240,255,0.04), rgba(10,15,30,0.85))',
          }}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
            </span>
            <span className="text-cyan-400 text-xs font-mono tracking-[0.25em] uppercase font-bold">
              STATUS: READY FOR DISPATCH
            </span>
          </div>

          <h3 className="text-3xl sm:text-4xl font-black text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
            INITIATE <span className="gradient-text-red">COLLABORATION</span>
          </h3>
          <p className="text-gray-400 text-sm max-w-xl mx-auto mb-8 leading-relaxed font-sans">
            Looking for SDE, Full-Stack, and Security-focused engineering talent? Transmit mission requirements directly.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.a
              href="mailto:yuvrajykarmarakar23@gmail.com"
              className="px-8 py-3.5 rounded-full text-xs font-mono font-bold tracking-[0.2em] text-white uppercase cursor-hover shadow-[0_0_25px_rgba(255,0,85,0.4)] border border-white/20"
              style={{ background: 'linear-gradient(135deg, #FF0055, #9900FF)' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              TRANSMIT MESSAGE ⚡
            </motion.a>

            <motion.a
              href="/Yuvraj_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full text-xs font-mono tracking-[0.15em] text-gray-200 glass-card border border-white/20 hover:border-white/40 uppercase cursor-hover flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={14} /> DOWNLOAD RESUME
            </motion.a>
          </div>
        </div>
      </motion.section>
    </div>
  );
}


