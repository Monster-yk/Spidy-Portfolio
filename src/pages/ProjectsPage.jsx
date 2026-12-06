import { motion } from 'framer-motion';
import { FloatingSpiders } from '../components/SpiderSymbols';
import experienceSpiderArt from '../assets/experience_spider_art.png';
import {
  FolderGit2,
  Github,
  ArrowUpRight,
  Zap,
  Code2,
  Scale,
  Globe,
  Brain,
  Users,
  TrendingUp,
  TrendingDown,
  Gauge,
  CheckCircle2,
  Sparkles,
  Clock,
  Activity,
} from 'lucide-react';

const projectsList = [
  {
    title: 'Daan Platform',
    category: 'Full-Stack MERN',
    status: 'Production Ready',
    statusClass: 'badge-green',
    icon: <Code2 size={22} />,
    iconBg: 'rgba(223, 31, 45, 0.12)',
    iconBorder: 'rgba(223, 31, 45, 0.35)',
    iconColor: '#DF1F2D',
    accentColor: '#DF1F2D',
    description:
      'A community volunteering and social donation platform connecting verified donors with grassroots welfare initiatives. Features dynamic donation trackers, campaign pipelines, and automated transparency auditing.',
    metrics: [
      {
        value: '+35%',
        label: 'faster API query latency',
        icon: <TrendingUp size={14} className="text-[#DF1F2D]" />,
      },
      {
        value: '+25%',
        label: 'increase in contributor conversion rate',
        icon: <TrendingUp size={14} className="text-[#DF1F2D]" />,
      },
      {
        value: '-40%',
        label: 'decrease in auth exceptions',
        icon: <TrendingDown size={14} className="text-[#DF1F2D]" />,
      },
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Redux Toolkit', 'JWT Auth'],
    github: 'https://github.com/Monster-yk/Daan',
  },
  {
    title: 'LibertyLedger System',
    category: 'Legal-Tech System',
    status: 'Verified System',
    statusClass: 'badge-blue',
    icon: <Scale size={22} />,
    iconBg: 'rgba(68, 123, 190, 0.12)',
    iconBorder: 'rgba(68, 123, 190, 0.35)',
    iconColor: '#447BBE',
    accentColor: '#447BBE',
    description:
      'Automated judicial evaluation engine for statutory bail eligibility assessment. Analyzes legal case criteria against constitutional provisions and IPC sections.',
    metrics: [
      {
        value: '+40%',
        label: 'acceleration in case dossier evaluation',
        icon: <TrendingUp size={14} className="text-[#447BBE]" />,
      },
      {
        value: '+30%',
        label: 'decision classification accuracy',
        icon: <TrendingUp size={14} className="text-[#447BBE]" />,
      },
    ],
    teamNote: 'Led agile cross-functional team of 6 developers',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Rule Engine', 'Decision Trees', 'REST APIs', 'Tailwind CSS'],
    github: 'https://github.com/Tej-A5/Bail-',
  },
  {
    title: 'Spider-Verse Portfolio',
    category: 'Web Application',
    status: 'Live',
    statusClass: 'badge-green',
    icon: <Globe size={22} />,
    iconBg: 'rgba(223, 31, 45, 0.12)',
    iconBorder: 'rgba(223, 31, 45, 0.35)',
    iconColor: '#DF1F2D',
    accentColor: '#DF1F2D',
    description:
      'High-fidelity cinematic developer portfolio with smooth micro-animations, custom cursor, modular route architecture and state management.',
    metrics: [
      {
        value: '100%',
        label: 'responsive across all devices',
        icon: <Gauge size={14} className="text-[#DF1F2D]" />,
      },
      {
        value: 'Optimized',
        label: 'performance with lazy loading & code split',
        icon: <CheckCircle2 size={14} className="text-[#DF1F2D]" />,
      },
      {
        value: 'Enhanced UX',
        label: 'with animations & immersive design',
        icon: <Sparkles size={14} className="text-[#DF1F2D]" />,
      },
    ],
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'React Router', 'Context API', 'Vite'],
    github: 'https://github.com/Yuvraj2305',
  },
  {
    title: 'Decision Engine',
    category: 'AI Engine',
    status: 'In Progress',
    statusClass: 'badge-yellow',
    icon: <Brain size={22} />,
    iconBg: 'rgba(68, 123, 190, 0.12)',
    iconBorder: 'rgba(68, 123, 190, 0.35)',
    iconColor: '#447BBE',
    accentColor: '#447BBE',
    description:
      'Intelligent decision support system using machine learning models and rule-based logic to automate complex business workflows.',
    metrics: [
      {
        value: 'In Progress',
        label: 'model training & optimization',
        icon: <Clock size={14} className="text-[#447BBE]" />,
      },
      {
        value: 'Real-time',
        label: 'decision support capabilities',
        icon: <Activity size={14} className="text-[#447BBE]" />,
      },
      {
        value: 'Scalable',
        label: 'for enterprise integration',
        icon: <TrendingUp size={14} className="text-[#447BBE]" />,
      },
    ],
    tech: ['Python', 'FastAPI', 'scikit-learn', 'PostgreSQL', 'Docker', 'Redis', 'Celery', 'REST APIs'],
    github: 'https://github.com/Yuvraj2305',
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen pt-8 sm:pt-12 pb-20 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto relative z-10">
      <FloatingSpiders count={3} />

      {/* Spider Art — Top Right (matching design screenshot) */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="hidden md:block absolute -right-8 -top-2 pointer-events-none z-0"
      >
        <div className="relative">
          <img
            src={experienceSpiderArt}
            alt="Spider emblem city background"
            className="w-[280px] lg:w-[360px] h-auto object-contain"
            style={{
              filter: 'drop-shadow(0 0 30px rgba(223,31,45,0.5))',
              maskImage: 'radial-gradient(ellipse 70% 70% at 40% 50%, black 30%, transparent 72%)',
              WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 40% 50%, black 30%, transparent 72%)',
            }}
          />
        </div>
      </motion.div>

      {/* Centered Header */}
      <div className="text-center mb-10 relative z-10">
        <div className="flex justify-center">
          <div className="section-badge">
            <FolderGit2 size={14} />
            <span>Repositories</span>
          </div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-3 font-heading"
        >
          Featured <span className="gradient-text-blue">Projects</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto leading-relaxed"
        >
          Production web platforms, automated decision engines,
          and open-source systems.
        </motion.p>
      </div>

      {/* Projects List */}
      <div className="space-y-6">
        {projectsList.map((p, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
            className="rounded-2xl border bg-[#0A0E1A] overflow-hidden transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
            style={{
              borderColor: `${p.accentColor}25`,
              borderLeftWidth: '3px',
              borderLeftColor: `${p.accentColor}60`,
            }}
          >
            <div className="p-5 sm:p-7">
              {/* 3-Column Grid Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                {/* ===== LEFT COLUMN: Icon + Category + Title + Description (5 cols) ===== */}
                <div className="lg:col-span-5">
                  <div className="flex items-start gap-4">
                    {/* Circular Icon */}
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 border"
                      style={{
                        background: p.iconBg,
                        borderColor: p.iconBorder,
                        color: p.iconColor,
                      }}
                    >
                      {p.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {/* Category Badge + Status */}
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span
                          className="text-[10px] font-mono font-bold tracking-wider uppercase"
                          style={{ color: p.accentColor }}
                        >
                          {p.category}
                        </span>
                        <span
                          className="text-[10px] font-mono px-2 py-0.5 rounded border"
                          style={{
                            color: p.status === 'In Progress' ? '#EAB308' : p.status === 'Live' ? '#22C55E' : '#94A3B8',
                            borderColor: p.status === 'In Progress' ? 'rgba(234,179,8,0.3)' : p.status === 'Live' ? 'rgba(34,197,94,0.3)' : 'rgba(148,163,184,0.2)',
                            background: p.status === 'In Progress' ? 'rgba(234,179,8,0.08)' : p.status === 'Live' ? 'rgba(34,197,94,0.08)' : 'rgba(148,163,184,0.06)',
                          }}
                        >
                          {p.status}
                        </span>
                      </div>

                      {/* Title */}
                      <h2 className="text-lg sm:text-xl font-bold text-white font-heading mb-2">
                        {p.title}
                      </h2>

                      {/* Description */}
                      <p className="text-slate-400 text-xs leading-relaxed">
                        {p.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* ===== MIDDLE COLUMN: Performance & Impact (4 cols) ===== */}
                <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-slate-800/60 pt-4 lg:pt-0 lg:pl-6">
                  <h3 className="text-[11px] font-mono font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5"
                    style={{ color: p.accentColor }}
                  >
                    <Zap size={12} />
                    <span>Performance & Impact</span>
                  </h3>

                  {/* Metrics Grid */}
                  <div className="flex flex-wrap gap-x-5 gap-y-3">
                    {p.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="min-w-[80px]">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          {m.icon}
                          <span className="text-sm font-bold text-white font-mono">{m.value}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 leading-tight block">{m.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Team Note (if present) */}
                  {p.teamNote && (
                    <div className="mt-3 flex items-center gap-1.5 text-[10px] text-slate-400">
                      <Users size={11} className="shrink-0" style={{ color: p.accentColor }} />
                      <span>{p.teamNote}</span>
                    </div>
                  )}
                </div>

                {/* ===== RIGHT COLUMN: Technologies + Source Code (3 cols) ===== */}
                <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-slate-800/60 pt-4 lg:pt-0 lg:pl-6 flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                      Technologies
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.map((t, i) => (
                        <span key={i} className="tech-chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Source Code Link */}
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider no-underline transition-colors group/link"
                    style={{ color: p.accentColor }}
                  >
                    <Code2 size={14} />
                    <span>Source Code</span>
                    <ArrowUpRight size={13} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
