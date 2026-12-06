import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import GlitchText from '../components/GlitchText';
import { FloatingSpiders, SpiderMask, SpiderIcon } from '../components/SpiderSymbols';
import {
  Code,
  Blocks,
  Database,
  Wrench,
  Download,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Sparkles,
  MapPin,
  Send,
  Check,
  Copy,
  ChevronRight,
  ArrowUpRight,
  Terminal,
  ShieldCheck,
  Layers,
  Award,
} from 'lucide-react';

/* ==================== DATA DEFINITIONS ==================== */

const skillsData = [
  {
    category: 'Core Languages',
    color: '#FF0055',
    icon: <Code size={20} />,
    items: ['C/C++', 'Python', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'SQL'],
  },
  {
    category: 'Frameworks & Frontend',
    color: '#00F0FF',
    icon: <Blocks size={20} />,
    items: ['React.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'Redux Toolkit'],
  },
  {
    category: 'Databases & Backend',
    color: '#0070F3',
    icon: <Database size={20} />,
    items: ['MongoDB', 'MySQL', 'RESTful APIs', 'Aggregation Pipelines', 'Relational Schemas'],
  },
  {
    category: 'Security & Tools',
    color: '#9900FF',
    icon: <Wrench size={20} />,
    items: ['Burp Suite', 'Ghidra', 'IDA Pro', 'JWT & RBAC', 'Git / GitHub', 'Linux / Bash'],
  },
];

const experienceData = [
  {
    role: 'Software Development Engineer Intern',
    company: 'VJTI Mumbai',
    location: 'Mumbai, India',
    period: 'May 2025 – Jul 2025',
    color: '#FF0055',
    points: [
      'Architected 3 production MERN web portals (Leave Management, PhD Review Pipelines, Real-time Attendance).',
      'Served 500+ active users across departmental faculties with high reliability and zero downtime.',
      'Optimized administrative throughput, slashing approval processing duration by 66%.',
      'Implemented enterprise JWT authentication paired with 5-tier Role-Based Access Control (RBAC).',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'RBAC'],
  },
  {
    role: 'Cybersecurity Research Intern',
    company: 'Center of Excellence in CNDS, VJTI',
    location: 'Mumbai, India',
    period: 'Jan 2025 – Feb 2025',
    color: '#00F0FF',
    points: [
      'Reverse-engineered 15+ complex Windows binaries and executables using Ghidra & IDA Pro.',
      'Identified 8 local privilege escalation vectors and architectural bypasses.',
      'Documented and patched 12 critical vulnerability surfaces in tested systems.',
    ],
    tech: ['Ghidra', 'IDA Pro', 'Binary Analysis', 'Reverse Engineering', 'Privilege Escalation'],
  },
  {
    role: 'Core Technical Member',
    company: 'Community of Coders (CoC), VJTI',
    location: 'Mumbai, India',
    period: '2024 – Present',
    color: '#9900FF',
    points: [
      'Spearheaded and organized 3 collegiate algorithmic contests with 100+ active participants.',
      'Mentored junior development teams in web architecture, algorithmic thinking, and Git version control best practices.',
    ],
    tech: ['Competitive Programming', 'Mentorship', 'Algorithms', 'Event Coordination'],
  },
];

const projectsData = [
  {
    title: 'Daan Platform',
    category: 'Full-Stack MERN Application',
    description:
      'High-performance social donation and community volunteering engine with optimized MongoDB aggregation pipelines and robust Redux state management.',
    highlights: [
      '+35% faster API latency with aggregate indexing',
      '+25% user conversion improvement',
      'Enterprise JWT authentication & RBAC integration',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Redux Toolkit'],
    github: 'https://github.com/Monster-yk/Daan',
    color: '#FF0055',
  },
  {
    title: 'LibertyLedger System',
    category: 'Legal-Tech & Rule Engine',
    description:
      'Automated legal case evaluation and bail eligibility assessment platform driven by dynamic rule-engine decision trees and statutory condition parsers.',
    highlights: [
      '+40% case evaluation throughput velocity',
      '+30% decision accuracy on statutory evaluation',
      'Led agile engineering team of 6 developers',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Rule Engine', 'Decision Trees'],
    github: 'https://github.com/Tej-A5/Bail-',
    color: '#00F0FF',
  },
];

const educationData = [
  {
    degree: 'B.Tech in Computer Engineering',
    institution: 'Veermata Jijabai Technological Institute (VJTI), Mumbai',
    period: '2022 – 2026',
    color: '#00F0FF',
    details: 'Focus on Distributed Systems, Algorithms, Cybersecurity, and Web Architecture.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC - Class XII)',
    institution: 'Vidyamandir Jr. College',
    period: '2020 – 2022',
    color: '#FF0055',
    details: 'Mathematics, Physics, and Computer Science.',
  },
  {
    degree: 'Secondary School Certificate (SSC - Class X)',
    institution: 'Ideal English School',
    period: '2020',
    color: '#9900FF',
    details: 'Graduated with distinction and academic honors.',
  },
];

/* ==================== MAIN PORTFOLIO COMPONENT ==================== */

export default function PortfolioPage() {
  const [copied, setCopied] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname.replace('/', '');
    if (path) {
      const el = document.getElementById(path);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location.pathname]);

  const copyEmail = () => {
    navigator.clipboard.writeText('yuvrajykarmarakar23@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen text-slate-100 relative overflow-hidden selection:bg-[#FF0055] selection:text-white">
      {/* Subtle Spider-Verse Ambient Accents (Non-intrusive) */}
      <FloatingSpiders count={4} />

      {/* ==================== 1. HERO / ABOUT SECTION ==================== */}
      <section
        id="about"
        className="relative min-h-[92vh] flex flex-col items-center justify-center px-6 text-center pt-24 pb-16"
      >
        <div className="max-w-4xl mx-auto z-10 flex flex-col items-center">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/20 text-cyan-300 text-xs font-mono tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(0,240,255,0.15)]"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>AVAILABLE FOR SDE & SECURITY ROLES</span>
          </motion.div>

          {/* Name Display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-4"
          >
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white tracking-tight leading-none mb-2">
              YUVRAJ
            </h1>
            <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-black gradient-text-red tracking-tight leading-none text-glow-red">
              KARMARKAR
            </h1>
          </motion.div>

          {/* Glowing Quantum Divider */}
          <motion.div
            className="w-32 h-[2px] mx-auto my-6"
            style={{
              background: 'linear-gradient(90deg, transparent, #FF0055, #00F0FF, transparent)',
              boxShadow: '0 0 16px rgba(0, 240, 255, 0.5)',
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          />

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg md:text-xl font-mono text-cyan-300 font-medium tracking-wide mb-4"
          >
            Full Stack Developer <span className="text-[#FF0055]">⚡</span> Cybersecurity Enthusiast{' '}
            <span className="text-[#FF0055]">⚡</span> Problem Solver
          </motion.p>

          {/* Clean Bio */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-8"
          >
            Computer Engineering undergraduate at <strong className="text-white">VJTI Mumbai</strong>.
            Passionate about architecting scalable MERN web applications, conducting binary vulnerability
            analysis, and pushing software reliability limits.
          </motion.p>

          {/* CTA Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-12"
          >
            <a
              href="#projects"
              className="px-7 py-3.5 rounded-full text-xs font-mono font-bold tracking-wider text-white uppercase cursor-hover border border-white/20 transition-all shadow-[0_0_20px_rgba(255,0,85,0.3)] hover:shadow-[0_0_30px_rgba(255,0,85,0.6)] hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #FF0055, #9900FF)' }}
            >
              View Projects
            </a>
            <a
              href="#experience"
              className="px-6 py-3.5 rounded-full text-xs font-mono font-bold tracking-wider text-gray-200 glass-card border border-white/15 hover:border-cyan-400 hover:text-white uppercase cursor-hover transition-all hover:scale-105"
            >
              Experience
            </a>
            <a
              href="#resume"
              className="px-6 py-3.5 rounded-full text-xs font-mono font-bold tracking-wider text-cyan-300 glass-card border border-cyan-500/30 hover:border-cyan-400 uppercase cursor-hover transition-all hover:scale-105 flex items-center gap-2"
            >
              <Download size={15} />
              Resume
            </a>
          </motion.div>

          {/* Quick Metrics Bar */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-3xl"
          >
            {[
              { label: 'Academic Hub', value: 'VJTI Mumbai', icon: <GraduationCap size={16} /> },
              { label: 'Specialization', value: 'Full-Stack & Security', icon: <Code size={16} /> },
              { label: 'Work Experience', value: '2 Internships', icon: <Briefcase size={16} /> },
              { label: 'Core Projects', value: 'Production Systems', icon: <FolderGit2 size={16} /> },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl glass-card border border-white/10 text-left transition-all hover:border-white/20"
              >
                <div className="text-cyan-400 mb-1 flex items-center gap-1.5 text-xs font-mono">
                  {stat.icon}
                  <span className="text-[11px] text-gray-400">{stat.label}</span>
                </div>
                <div className="font-bold text-sm text-white font-mono">{stat.value}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==================== 2. EXPERIENCE SECTION ==================== */}
      <section id="experience" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/30 bg-red-950/20 text-red-400 text-xs font-mono tracking-widest uppercase mb-3">
            <Briefcase size={13} />
            <span>CAREER TRACK & INTERNSHIPS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
            Work <span className="gradient-text-red">Experience</span>
          </h2>
          <p className="text-gray-400 text-sm font-mono max-w-md mx-auto">
            Practical engineering impact across software development and security research.
          </p>
        </div>

        <div className="space-y-6">
          {experienceData.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 sm:p-8 rounded-2xl glass-card border border-white/10 hover:border-white/20 transition-all relative overflow-hidden group"
            >
              {/* Subtle side accent */}
              <div
                className="absolute top-0 left-0 bottom-0 w-1.5"
                style={{ background: exp.color }}
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs sm:text-sm mt-1">
                    <span className="font-semibold">{exp.company}</span>
                    <span>•</span>
                    <span className="text-gray-400">{exp.location}</span>
                  </div>
                </div>
                <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono border border-white/15 bg-white/5 text-gray-300 w-fit">
                  {exp.period}
                </div>
              </div>

              {/* Bullet Points */}
              <ul className="space-y-2.5 mb-5 text-gray-300 text-sm leading-relaxed">
                {exp.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2.5">
                    <span className="text-cyan-400 mt-1 shrink-0">▸</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 pt-3 border-t border-white/5">
                {exp.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono text-gray-300 border border-white/10 bg-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ==================== 3. PROJECTS SECTION ==================== */}
      <section id="projects" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/20 text-cyan-400 text-xs font-mono tracking-widest uppercase mb-3">
            <FolderGit2 size={13} />
            <span>ENGINEERED ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
            Featured <span className="gradient-text-cyan">Projects</span>
          </h2>
          <p className="text-gray-400 text-sm font-mono max-w-md mx-auto">
            Production full-stack platforms and algorithmic systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-7 rounded-2xl glass-card border border-white/10 hover:border-cyan-500/40 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Card Header */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="text-[11px] font-mono font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded border"
                    style={{
                      color: project.color,
                      borderColor: `${project.color}40`,
                      background: `${project.color}10`,
                    }}
                  >
                    {project.category}
                  </span>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                    aria-label="GitHub Repository"
                  >
                    <Github size={18} />
                  </a>
                </div>

                <h3 className="text-2xl font-bold text-white mb-2 font-heading group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-300 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Key Metrics / Highlights */}
                <div className="space-y-1.5 mb-6">
                  {project.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-center gap-2 text-xs font-mono text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: project.color }} />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Tech & Links */}
              <div>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono text-gray-300 border border-white/10 bg-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400 hover:text-cyan-300 uppercase tracking-wider group-hover:underline"
                >
                  <span>Explore Repository</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ==================== 4. SKILLS SECTION ==================== */}
      <section id="skills" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-950/20 text-purple-400 text-xs font-mono tracking-widest uppercase mb-3">
            <Wrench size={13} />
            <span>CORE STACK & CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
            Technical <span className="text-[#C084FC]">Arsenal</span>
          </h2>
          <p className="text-gray-400 text-sm font-mono max-w-md mx-auto">
            Tools, languages, frameworks, and security analysis suites.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl glass-card border border-white/10 hover:border-white/20 transition-all flex flex-col"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${cat.color}15`, color: cat.color }}
              >
                {cat.icon}
              </div>

              <h3 className="text-base font-bold text-white mb-4 font-heading">{cat.category}</h3>

              <div className="flex flex-wrap gap-2">
                {cat.items.map((item, iIdx) => (
                  <span
                    key={iIdx}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono text-gray-200 border border-white/10 bg-white/5"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ==================== 5. RESUME & EDUCATION SECTION ==================== */}
      <section id="resume" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-yellow-500/30 bg-yellow-950/20 text-yellow-400 text-xs font-mono tracking-widest uppercase mb-3">
            <GraduationCap size={13} />
            <span>CREDENTIALS & DOSSIER</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
            Resume & <span className="gradient-text-red">Education</span>
          </h2>
          <p className="text-gray-400 text-sm font-mono max-w-md mx-auto">
            Academic milestones, credentials, and printable engineering resume.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Resume Download Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 p-7 rounded-2xl glass-card border border-cyan-500/30 flex flex-col justify-between"
            style={{
              background: 'linear-gradient(135deg, rgba(0,240,255,0.06), rgba(255,0,85,0.04))',
            }}
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-4 border border-cyan-500/30">
                <Download size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 font-heading">Engineering Resume</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                Comprehensive one-page PDF outlining full stack proficiencies, security research, internship
                records, and contact references.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="mailto:yuvrajykarmarakar23@gmail.com?subject=Resume%20Request%20-%20Yuvraj%20Karmarkar"
                className="w-full py-3.5 px-5 rounded-xl font-mono text-xs font-bold text-white uppercase tracking-wider flex items-center justify-center gap-2 cursor-hover border border-white/20 transition-all shadow-[0_0_20px_rgba(0,240,255,0.25)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)]"
                style={{ background: 'linear-gradient(135deg, #00F0FF, #0070F3)' }}
              >
                <Mail size={16} /> Request Updated PDF
              </a>
              <a
                href="https://www.linkedin.com/in/yuvraj-karmarkar-124740276/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-xl font-mono text-xs font-medium text-gray-300 glass-card border border-white/10 hover:border-white/30 flex items-center justify-center gap-2 hover:text-white transition-all"
              >
                <Linkedin size={15} /> View LinkedIn Profile
              </a>
            </div>
          </motion.div>

          {/* Education Timeline */}
          <div className="lg:col-span-2 space-y-4">
            {educationData.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-2xl glass-card border border-white/10 hover:border-white/20 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono mb-1" style={{ color: edu.color }}>
                    <GraduationCap size={14} />
                    <span>{edu.period}</span>
                  </div>
                  <h4 className="text-lg font-bold text-white font-heading">{edu.degree}</h4>
                  <p className="text-gray-300 text-sm mt-0.5">{edu.institution}</p>
                  <p className="text-gray-400 text-xs mt-2 font-mono">{edu.details}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 6. CONTACT SECTION ==================== */}
      <section id="contact" className="py-24 px-6 max-w-4xl mx-auto relative z-10 text-center">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/20 text-cyan-400 text-xs font-mono tracking-widest uppercase mb-3">
            <Send size={13} />
            <span>TRANSMISSION PROTOCOL</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
            Get In <span className="gradient-text-cyan">Touch</span>
          </h2>
          <p className="text-gray-400 text-sm font-mono max-w-md mx-auto">
            Available for software engineering roles, security research, and collaborative missions.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 sm:p-10 rounded-3xl glass-card border border-white/15 max-w-2xl mx-auto"
        >
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-2 text-sm font-mono text-gray-300 bg-white/5 border border-white/10 px-4 py-2 rounded-xl max-w-full overflow-hidden">
              <Mail size={16} className="text-cyan-400 shrink-0" />
              <span className="truncate">yuvrajykarmarakar23@gmail.com</span>
              <button
                onClick={copyEmail}
                className="ml-2 text-xs text-gray-400 hover:text-white p-1 rounded transition-colors"
                title="Copy email"
              >
                {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:yuvrajykarmarakar23@gmail.com"
                className="px-7 py-3.5 rounded-full text-xs font-mono font-bold tracking-wider text-white uppercase cursor-hover border border-white/20 transition-all shadow-[0_0_20px_rgba(255,0,85,0.3)] hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #FF0055, #9900FF)' }}
              >
                Send Direct Email
              </a>
              <a
                href="https://www.linkedin.com/in/yuvraj-karmarkar-124740276/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full text-xs font-mono font-bold tracking-wider text-gray-200 glass-card border border-white/15 hover:border-cyan-400 uppercase cursor-hover transition-all hover:scale-105 flex items-center gap-2"
              >
                <Linkedin size={15} /> LinkedIn
              </a>
              <a
                href="https://github.com/Yuvraj2305"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full text-xs font-mono font-bold tracking-wider text-gray-200 glass-card border border-white/15 hover:border-cyan-400 uppercase cursor-hover transition-all hover:scale-105 flex items-center gap-2"
              >
                <Github size={15} /> GitHub
              </a>
            </div>
          </div>
        </motion.div>

        {/* Footer info */}
        <div className="mt-20 text-center text-xs font-mono text-gray-400 flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <SpiderIcon size={16} color="#FF0055" />
            <span>YUVRAJ KARMARKAR © {new Date().getFullYear()}</span>
          </div>
          <p className="text-[11px] text-gray-400">
            Crafted with React, Tailwind CSS, and Framer Motion.
          </p>
        </div>
      </section>
    </div>
  );
}
