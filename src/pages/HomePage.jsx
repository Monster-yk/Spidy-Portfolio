import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import spidermanHeroArt from '../assets/spiderman_hero_art.png';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Briefcase,
  FolderGit2,
  Film,
  Monitor,
  Users,
  ShieldAlert,
  Bug,
  Code2,
  Activity,
  User,
} from 'lucide-react';

export default function HomePage() {
  const coreTech = [
    'React.js',
    'Node.js',
    'MongoDB',
    'Express.js',
    'C++',
    'Python',
    'Ghidra',
    'IDA Pro',
    'Tailwind CSS',
    'JWT & RBAC',
  ];

  return (
    <div className="min-h-screen pt-8 sm:pt-12 pb-20 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto relative z-10">
      {/* ============================================================
          1. HERO SECTION (SPLIT 2-COLUMN MATCHING MOCKUP)
      ============================================================ */}
      <section className="pt-8 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: Bio, Heading & CTAs (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Greeting Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-1.5 text-xs font-mono font-medium text-[#7BA7DB] mb-3"
          >
            <span>🕷️</span>
            <span>Hey, I'm</span>
          </motion.div>

          {/* Main Name */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-none mb-2 font-heading"
          >
            <span className="text-white">Yuvraj </span>
            <span className="text-[#DF1F2D]">Karmarkar</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sm sm:text-base font-semibold text-[#447BBE] mb-4 font-mono"
          >
            Full-Stack Developer <span className="text-white">•</span> Cybersecurity Researcher
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 max-w-xl"
          >
            Architecting production MERN platforms serving 500+ active campus users,
            reverse-engineering Windows executables for vulnerability mitigation, and building
            high-performance distributed web applications.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center gap-3 mb-5"
          >
            <Link to="/projects" className="btn-spidey-primary">
              <span>Explore Projects</span>
              <ArrowRight size={14} />
            </Link>

            <Link to="/experience" className="btn-spidey-secondary">
              <Briefcase size={14} className="text-[#447BBE]" />
              <span>View Timeline</span>
            </Link>

            <Link to="/resume" className="btn-spidey-secondary">
              <Download size={13} className="text-[#447BBE]" />
              <span>Resume</span>
            </Link>
          </motion.div>

          {/* Social Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <a
              href="https://github.com/Yuvraj2305"
              target="_blank"
              rel="noopener noreferrer"
              className="social-badge-pill"
            >
              <Github size={14} className="text-white" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/yuvraj-karmarkar-124740276/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-badge-pill"
            >
              <Linkedin size={14} className="text-[#447BBE]" />
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:yuvrajykarmarakar23@gmail.com"
              className="social-badge-pill"
            >
              <Mail size={14} className="text-[#DF1F2D]" />
              <span>Email</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Spider-Man City Illustration (5 cols) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="hidden md:flex lg:col-span-5 relative items-center justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[480px] overflow-hidden rounded-2xl">
            {/* Spider-Man city scene */}
            <img
              src={spidermanHeroArt}
              alt="Spider-Man overlooking night city skyline"
              className="w-full h-auto object-cover object-center rounded-2xl select-none pointer-events-none"
              style={{
                filter: 'drop-shadow(0 0 30px rgba(223, 31, 45, 0.35))',
              }}
            />
            {/* Subtle glow blend */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#06080F]/60 via-transparent to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* ============================================================
          2. METRIC STATS CARDS (4 CHAMFERED CUT-CORNER CARDS)
      ============================================================ */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {/* Card 1: Production Portals */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="spidey-chamfer-red p-5 flex items-center gap-4"
        >
          <div className="w-11 h-11 rounded-xl bg-[#DF1F2D]/10 border border-[#DF1F2D]/30 text-[#DF1F2D] flex items-center justify-center shrink-0">
            <Monitor size={20} />
          </div>
          <div>
            <div className="text-2xl font-black text-[#DF1F2D] leading-none mb-1 font-heading">
              3
            </div>
            <div className="text-xs font-bold text-white leading-tight">
              Production Portals
            </div>
            <div className="text-[11px] text-slate-400 font-mono mt-0.5">
              MERN Stack Architecture
            </div>
          </div>
        </motion.div>

        {/* Card 2: Active Users */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="spidey-chamfer-blue p-5 flex items-center gap-4"
        >
          <div className="w-11 h-11 rounded-xl bg-[#447BBE]/10 border border-[#447BBE]/30 text-[#447BBE] flex items-center justify-center shrink-0">
            <Users size={20} />
          </div>
          <div>
            <div className="text-2xl font-black text-[#447BBE] leading-none mb-1 font-heading">
              500+
            </div>
            <div className="text-xs font-bold text-white leading-tight">
              Active Users Served
            </div>
            <div className="text-[11px] text-slate-400 font-mono mt-0.5">
              VJTI Faculty & Students
            </div>
          </div>
        </motion.div>

        {/* Card 3: Binaries Analyzed */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="spidey-chamfer-red p-5 flex items-center gap-4"
        >
          <div className="w-11 h-11 rounded-xl bg-[#DF1F2D]/10 border border-[#DF1F2D]/30 text-[#DF1F2D] flex items-center justify-center shrink-0">
            <ShieldAlert size={20} />
          </div>
          <div>
            <div className="text-2xl font-black text-[#DF1F2D] leading-none mb-1 font-heading">
              15+
            </div>
            <div className="text-xs font-bold text-white leading-tight">
              Binaries Analyzed
            </div>
            <div className="text-[11px] text-slate-400 font-mono mt-0.5">
              Ghidra & IDA Pro Reverse Eng.
            </div>
          </div>
        </motion.div>

        {/* Card 4: Security Vulnerabilities */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="spidey-chamfer-blue p-5 flex items-center gap-4"
        >
          <div className="w-11 h-11 rounded-xl bg-[#447BBE]/10 border border-[#447BBE]/30 text-[#447BBE] flex items-center justify-center shrink-0">
            <Bug size={20} />
          </div>
          <div>
            <div className="text-2xl font-black text-[#447BBE] leading-none mb-1 font-heading">
              12
            </div>
            <div className="text-xs font-bold text-white leading-tight">
              Security Vulnerabilities
            </div>
            <div className="text-[11px] text-slate-400 font-mono mt-0.5">
              CVE Audits & Mitigations
            </div>
          </div>
        </motion.div>
      </section>

      {/* ============================================================
          3. ACTIVE TELEMETRY DOSSIER (MATCHING MOCKUP 3-COLUMN HUB)
      ============================================================ */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="spidey-card p-6 sm:p-7 mb-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Col 1: Identity & Base (3 cols) */}
          <div className="md:col-span-3 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#DF1F2D] uppercase tracking-wider mb-2">
              <User size={14} />
              <span>Identity & Base</span>
            </div>
            <div className="space-y-2 text-xs font-mono">
              <div>
                <span className="text-slate-500 block text-[11px]">NAME:</span>
                <span className="text-white font-bold text-sm">Yuvraj Karmarkar</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">INSTITUTE:</span>
                <span className="text-slate-300">VJTI Mumbai ('26)</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">MAJOR:</span>
                <span className="text-[#447BBE] font-semibold">Computer Engineering</span>
              </div>
            </div>
          </div>

          {/* Col 2: Active Telemetry (4 cols) */}
          <div className="md:col-span-4 space-y-2 border-t md:border-t-0 md:border-l border-slate-800/80 pt-4 md:pt-0 md:pl-6">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#447BBE] uppercase tracking-wider mb-2">
              <Activity size={14} />
              <span>Active Telemetry</span>
            </div>
            <div className="space-y-3 text-xs font-mono">
              <div>
                <span className="text-slate-500 block text-[11px]">INTERNSHIP 1:</span>
                <span className="text-white font-bold">SDE Intern @ VJTI</span>
                <span className="text-slate-400 block text-[11px] mt-0.5">
                  3 Production MERN Portals
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">INTERNSHIP 2:</span>
                <span className="text-white font-bold">Security Research @ CNDS</span>
                <span className="text-slate-400 block text-[11px] mt-0.5">
                  Ghidra & IDA Pro Binary Audits
                </span>
              </div>
            </div>
          </div>

          {/* Col 3: Core Stack (5 cols) */}
          <div className="md:col-span-5 space-y-2 border-t md:border-t-0 md:border-l border-slate-800/80 pt-4 md:pt-0 md:pl-6">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#DF1F2D] uppercase tracking-wider">
                <Code2 size={14} />
                <span>Core Stack</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#447BBE]/10 border border-[#447BBE]/30 text-[10px] font-mono text-[#447BBE]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#447BBE] animate-pulse" />
                <span>SYSTEM_ACTIVE</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {coreTech.map((tech) => (
                <span key={tech} className="spidey-tech-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ============================================================
          4. EXPLORE PORTALS (3 CHAMFERED CARDS MATCHING MOCKUP)
      ============================================================ */}
      <section>
        {/* Title */}
        <div className="text-center mb-6">
          <h2 className="text-xl sm:text-2xl font-bold font-heading flex items-center justify-center gap-2">
            <span>🕷️</span>
            <span className="text-white">Explore </span>
            <span className="text-[#DF1F2D]">Portals</span>
          </h2>
        </div>

        {/* 3 Portal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Portal 1: Work Experience */}
          <Link
            to="/experience"
            className="spidey-card p-5 sm:p-6 flex flex-col justify-between no-underline group border-l-2 border-l-[#DF1F2D]"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#DF1F2D]/10 border border-[#DF1F2D]/30 text-[#DF1F2D] flex items-center justify-center mb-3">
                <Briefcase size={20} />
              </div>
              <h3 className="text-base font-bold text-white font-heading mb-1.5 group-hover:text-[#DF1F2D] transition-colors">
                Work Experience
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed mb-4">
                SDE Intern at VJTI (3 production portals shipped) and Cybersecurity Research at CNDS.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#DF1F2D]">
              <span>View Timeline</span>
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Portal 2: Featured Projects */}
          <Link
            to="/projects"
            className="spidey-card p-5 sm:p-6 flex flex-col justify-between no-underline group border-l-2 border-l-[#447BBE]"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#447BBE]/10 border border-[#447BBE]/30 text-[#447BBE] flex items-center justify-center mb-3">
                <FolderGit2 size={20} />
              </div>
              <h3 className="text-base font-bold text-white font-heading mb-1.5 group-hover:text-[#447BBE] transition-colors">
                Featured Projects
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed mb-4">
                Daan donation platform (MERN) and LibertyLedger bail evaluation engine.
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#447BBE]">
              <span>View Repositories</span>
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Portal 3: Entertainment Lounge */}
          <Link
            to="/entertainment/movies"
            className="spidey-card p-5 sm:p-6 flex flex-col justify-between no-underline group border-l-2 border-l-[#DF1F2D]"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#DF1F2D]/10 border border-[#DF1F2D]/30 text-[#DF1F2D] flex items-center justify-center mb-3">
                <Film size={20} />
              </div>
              <h3 className="text-base font-bold text-white font-heading mb-1.5 group-hover:text-[#DF1F2D] transition-colors">
                Entertainment Lounge
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed mb-4">
                Interactive rating vault for Movies, Series, Anime, and Literature. Cast your ratings!
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#DF1F2D]">
              <span>Rate Movies & Shows</span>
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
