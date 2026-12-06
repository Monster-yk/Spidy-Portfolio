import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

/* ===== SPIDER EMBLEM SVG (Accurate Spider-Man Silhouette) ===== */
function SpidyLogo({ size = 50, color = '#DF1F2D', className = '', glow = true }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      style={glow ? { filter: `drop-shadow(0 0 8px ${color}) drop-shadow(0 0 16px ${color}70)` } : {}}
    >
      {/* Spider Head */}
      <path d="M50 16 L56 24 L44 24 Z" fill={color} />
      {/* Spider Thorax */}
      <path d="M50 26 L55 35 L45 35 Z" fill={color} />
      {/* Spider Abdomen */}
      <path d="M50 37 L58 52 L50 72 L42 52 Z" fill={color} />

      {/* Left Legs */}
      <path
        d="M45 28 L28 17 L20 28"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 32 L22 27 L14 42"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 42 L24 49 L18 68"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M46 50 L32 64 L28 82"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right Legs */}
      <path
        d="M55 28 L72 17 L80 28"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M56 32 L78 27 L86 42"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M56 42 L76 49 L82 68"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M54 50 L68 64 L72 82"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ===== SKILL LOGO SVGs ===== */
function CppLogo() {
  return (
    <div className="w-5 h-5 rounded-full bg-[#DF1F2D]/20 border border-[#DF1F2D]/60 flex items-center justify-center">
      <span className="text-[11px] font-extrabold text-[#DF1F2D] font-mono leading-none">C</span>
    </div>
  );
}

function PythonLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M11.9 2C6.8 2 7.1 4.2 7.1 4.2L7.2 6.5H12V7.2H5.1S2 6.8 2 12C2 17.2 4.7 17 4.7 17H6.3V14.7C6.3 12 8.6 12 8.6 12H13.4C15.8 12 16.3 9.7 16.3 9.7V4.7C16.3 4.7 16.6 2 11.9 2ZM9.5 3.6C10.1 3.6 10.6 4.1 10.6 4.7C10.6 5.3 10.1 5.8 9.5 5.8C8.9 5.8 8.4 5.3 8.4 4.7C8.4 4.1 8.9 3.6 9.5 3.6Z"
        fill="#387eb8"
      />
      <path
        d="M12.1 22C17.2 22 16.9 19.8 16.9 19.8L16.8 17.5H12V16.8H18.9S22 17.2 22 12C22 6.8 19.3 7 19.3 7H17.7V9.3C17.7 12 15.4 12 15.4 12H10.6C8.2 12 7.7 14.3 7.7 14.3V19.3C7.7 19.3 7.4 22 12.1 22ZM14.5 20.4C13.9 20.4 13.4 19.9 13.4 19.3C13.4 18.7 13.9 18.2 14.5 18.2C15.1 18.2 15.6 18.7 15.6 19.3C15.6 19.9 15.1 20.4 14.5 20.4Z"
        fill="#ffe873"
      />
    </svg>
  );
}

function JSLogo() {
  return (
    <div className="w-[18px] h-[18px] rounded-[3px] bg-[#f7df1e] flex items-end justify-end p-[1.5px]">
      <span className="text-[10px] font-black text-black leading-none tracking-tighter">JS</span>
    </div>
  );
}

function HTMLLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M3 2L5 19L12 21L19 19L21 2H3Z" fill="#e44d26" />
      <path d="M12 4V19.5L17.5 17.8L19.2 4H12Z" fill="#f16529" />
      <path d="M7 7.5H17L16.7 10.5H12V12.5H16.5L16 16.2L12 17.3V15.1L14.2 14.5L14.4 12.5H7.5L7 7.5Z" fill="white" />
    </svg>
  );
}

function SQLLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#DF1F2D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  );
}

function ReactLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00d8ff" strokeWidth="1.5">
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="2" fill="#00d8ff" />
    </svg>
  );
}

function NodeLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#68a063">
      <path d="M12 2L2 7.8V16.2L12 22L22 16.2V7.8L12 2ZM12 4.2L19.8 8.8V15.2L12 19.8L4.2 15.2V8.8L12 4.2Z" />
    </svg>
  );
}

function ExpressLogo() {
  return (
    <div className="w-[20px] h-[18px] rounded bg-slate-800/80 border border-slate-700 flex items-center justify-center">
      <span className="text-[10px] font-mono font-bold text-slate-300">ex</span>
    </div>
  );
}

function TailwindLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#38bdf8">
      <path d="M12 6c-3 0-4.8 1.5-5.4 4.5 1.2-1.5 2.7-2.1 4.5-1.8 1.05.17 1.8 0.93 2.63 1.77C15.08 11.83 16.71 13.5 20.4 13.5c3 0 4.8-1.5 5.4-4.5-1.2 1.5-2.7 2.1-4.5 1.8-1.05-.17-1.8-.93-2.63-1.77C17.32 7.67 15.69 6 12 6zm-8.4 7.5c-3 0-4.8 1.5-5.4 4.5 1.2-1.5 2.7-2.1 4.5-1.8 1.05.17 1.8.93 2.63 1.77C6.68 19.33 8.31 21 12 21c3 0 4.8-1.5 5.4-4.5-1.2 1.5-2.7 2.1-4.5 1.8-1.05-.17-1.8-.93-2.63-1.77C8.92 15.17 7.29 13.5 3.6 13.5z" />
    </svg>
  );
}

function ReduxLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#764abc" strokeWidth="1.8">
      <circle cx="12" cy="12" r="3" />
      <path d="M6 12a6 6 0 1 0 12 0a6 6 0 1 0-12 0" />
      <path d="M12 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12" />
    </svg>
  );
}

function MongoLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#47a248">
      <path d="M12 2C12 2 6 7.5 6 13.5C6 17.5 8.7 21 12 22C15.3 21 18 17.5 18 13.5C18 7.5 12 2 12 2ZM12 20.2V3.8C14.7 6.4 16.5 10 16.5 13.5C16.5 16.7 14.5 19.5 12 20.2Z" />
    </svg>
  );
}

function MySQLLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00758f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 14c2-4 7-8 13-6" />
      <path d="M17 8c2 2 3 5 3 8" />
      <path d="M3 16c4 3 11 3 17 0" />
    </svg>
  );
}

function APILogo() {
  return (
    <div className="w-[24px] h-[16px] rounded bg-[#a855f7]/15 border border-[#a855f7]/50 flex items-center justify-center">
      <span className="text-[9px] font-mono font-bold text-[#c084fc]">API</span>
    </div>
  );
}

function JWTLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <circle cx="12" cy="11" r="2" />
      <path d="M12 13v3" />
    </svg>
  );
}

function GhidraLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#DF1F2D">
      <circle cx="12" cy="12" r="9" stroke="#DF1F2D" strokeWidth="1.5" fill="none" />
      <path d="M12 7c-2.8 0-5 2.2-5 5s2.2 5 5 5c1.4 0 2.7-.6 3.6-1.5l-1.5-1.5c-.5.5-1.3.8-2.1.8-1.7 0-3-1.3-3-3s1.3-3 3-3c1.7 0 3 1.3 3 3h2c0-2.8-2.2-5-5-5z" />
    </svg>
  );
}

function IDALogo() {
  return (
    <div className="w-[24px] h-[16px] rounded bg-red-950/40 border border-[#DF1F2D]/50 flex items-center justify-center">
      <span className="text-[9px] font-mono font-bold text-[#DF1F2D]">IDA</span>
    </div>
  );
}

function BurpLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#ff6633">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#ff6633" />
      <path d="M8 8h8v2H8zm0 3h6v2H8zm0 3h8v2H8z" fill="#0c101d" />
    </svg>
  );
}

function GitHubLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-slate-300">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinuxLogo() {
  return (
    <div className="w-[18px] h-[18px] flex items-center justify-center font-mono font-bold text-[#DF1F2D] text-xs">
      &gt;_
    </div>
  );
}

/* ===== SKILL DATA ===== */
const skillsSections = [
  {
    category: 'Programming Languages',
    subtitle: 'Core languages & scripting',
    accentColor: '#DF1F2D',
    categoryIcon: '< / >',
    cornerLabel: '{ }',
    skills: [
      { name: 'C / C++', level: 'ADVANCED', dots: 5, icon: <CppLogo /> },
      { name: 'Python', level: 'PROFICIENT', dots: 4, icon: <PythonLogo /> },
      { name: 'JavaScript (ES6+)', level: 'ADVANCED', dots: 5, icon: <JSLogo /> },
      { name: 'HTML5 & CSS3', level: 'ADVANCED', dots: 5, icon: <HTMLLogo /> },
      { name: 'SQL', level: 'PROFICIENT', dots: 4, icon: <SQLLogo /> },
    ],
  },
  {
    category: 'Frameworks & Web',
    subtitle: 'Build modern & scalable apps',
    accentColor: '#38bdf8',
    categoryIcon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    cornerLabel: '</>',
    skills: [
      { name: 'React.js', level: 'ADVANCED', dots: 5, icon: <ReactLogo /> },
      { name: 'Node.js', level: 'ADVANCED', dots: 5, icon: <NodeLogo /> },
      { name: 'Express.js', level: 'ADVANCED', dots: 5, icon: <ExpressLogo /> },
      { name: 'Tailwind CSS', level: 'ADVANCED', dots: 5, icon: <TailwindLogo /> },
      { name: 'Redux Toolkit', level: 'PROFICIENT', dots: 4, icon: <ReduxLogo /> },
    ],
  },
  {
    category: 'Databases & APIs',
    subtitle: 'Data storage & communication',
    accentColor: '#c084fc',
    categoryIcon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    cornerLabel: '{...}',
    skills: [
      { name: 'MongoDB', level: 'ADVANCED', dots: 5, icon: <MongoLogo /> },
      { name: 'MySQL', level: 'PROFICIENT', dots: 4, icon: <MySQLLogo /> },
      { name: 'RESTful APIs', level: 'ADVANCED', dots: 5, icon: <APILogo /> },
      { name: 'JWT & RBAC', level: 'ADVANCED', dots: 5, icon: <JWTLogo /> },
    ],
  },
  {
    category: 'Security & Analysis Tools',
    subtitle: 'Analyze, secure & reverse engineer',
    accentColor: '#DF1F2D',
    categoryIcon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#DF1F2D" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    cornerLabel: <Lock size={15} className="text-slate-600" />,
    skills: [
      { name: 'Ghidra', level: 'PROFICIENT', dots: 4, icon: <GhidraLogo /> },
      { name: 'IDA Pro', level: 'PROFICIENT', dots: 4, icon: <IDALogo /> },
      { name: 'Burp Suite', level: 'PROFICIENT', dots: 4, icon: <BurpLogo /> },
      { name: 'Git & GitHub', level: 'ADVANCED', dots: 5, icon: <GitHubLogo /> },
      { name: 'Linux / Bash', level: 'ADVANCED', dots: 5, icon: <LinuxLogo /> },
    ],
  },
];

/* ===== 6-DOT PROFICIENCY INDICATOR ===== */
function DotMeter({ filled, total = 6, color }) {
  return (
    <div className="flex items-center gap-[6px]">
      {Array.from({ length: total }).map((_, i) => {
        const isFilled = i < filled;
        return (
          <div
            key={i}
            className="w-[7px] h-[7px] rounded-full transition-all"
            style={{
              backgroundColor: isFilled ? color : 'transparent',
              border: isFilled ? `1px solid ${color}` : '1px solid rgba(100, 116, 139, 0.4)',
              boxShadow: isFilled ? `0 0 6px ${color}80` : 'none',
            }}
          />
        );
      })}
    </div>
  );
}

/* ===== MAIN SKILLS PAGE COMPONENT ===== */
export default function SkillsPage() {
  return (
    <div className="min-h-screen pt-4 sm:pt-8 pb-16 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto relative z-10">
      {/* Background corner webs */}
      <div className="absolute top-0 left-0 w-64 h-64 pointer-events-none opacity-20 overflow-hidden">
        <svg viewBox="0 0 100 100" fill="none" stroke="#DF1F2D">
          <path d="M0,0 L100,0 M0,0 L70,70 M0,0 L0,100 M0,0 L30,90 M0,0 L90,30" strokeWidth="0.6" />
          <path d="M0,30 Q15,25 30,0 M0,60 Q30,50 60,0 M0,90 Q45,75 90,0" strokeWidth="0.6" />
          <path d="M0,45 Q22.5,37.5 45,0 M0,75 Q45,60 75,0" strokeWidth="0.4" strokeDasharray="2,2" />
        </svg>
      </div>
      <div className="absolute top-0 right-0 w-64 h-64 pointer-events-none opacity-15 overflow-hidden" style={{ transform: 'scaleX(-1)' }}>
        <svg viewBox="0 0 100 100" fill="none" stroke="#38bdf8">
          <path d="M0,0 L100,0 M0,0 L70,70 M0,0 L0,100 M0,0 L30,90 M0,0 L90,30" strokeWidth="0.6" />
          <path d="M0,30 Q15,25 30,0 M0,60 Q30,50 60,0 M0,90 Q45,75 90,0" strokeWidth="0.6" />
        </svg>
      </div>

      {/* TOP RIGHT HANGING SPIDER */}
      <div className="hidden lg:block absolute top-0 right-16 pointer-events-none z-20">
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 110 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="w-[1.5px]"
            style={{
              background: 'linear-gradient(180deg, rgba(223,31,45,0.2) 0%, rgba(223,31,45,0.8) 100%)',
              boxShadow: '0 0 6px rgba(223,31,45,0.5)',
            }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="relative -mt-1"
          >
            <div
              className="absolute -inset-4 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(223,31,45,0.35) 0%, rgba(223,31,45,0.1) 40%, transparent 70%)',
              }}
            />
            <SpidyLogo size={32} color="#DF1F2D" glow={true} />
          </motion.div>
        </div>
      </div>

      {/* ===== HEADER AREA ===== */}
      <div className="relative text-center mb-10 pt-2">
        {/* Faint Code snippet behind title */}
        <div className="hidden md:block absolute left-8 lg:left-24 top-0 text-left font-mono text-[11px] text-red-500/25 select-none pointer-events-none leading-tight">
          <p>function createWeb() &#123;</p>
          <p className="pl-3">let strength = 'precision';</p>
          <p className="pl-3">let focus = 'relentless';</p>
          <p className="pl-3">return build();</p>
          <p>&#125;</p>
          <p className="text-red-500/15">&lt;/web&gt;</p>
        </div>

        {/* Small badge with arrows */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 mb-3"
        >
          <span className="font-mono text-xs text-[#DF1F2D] opacity-70 tracking-widest">&lt;---&gt;</span>
          <span className="font-mono text-xs font-bold text-[#DF1F2D] tracking-widest uppercase">
            TECHNICAL PROFICIENCIES
          </span>
          <span className="font-mono text-xs text-[#DF1F2D] opacity-70 tracking-widest">&lt;---&gt;</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-3 font-heading"
        >
          Technical{' '}
          <span className="bg-gradient-to-r from-[#DF1F2D] via-[#DF1F2D] to-[#38bdf8] bg-clip-text text-transparent">
            Arsenal
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto leading-relaxed"
        >
          Programming languages, frameworks, databases,
          <br className="hidden sm:block" />
          and reverse engineering tools.
        </motion.p>
      </div>

      {/* ===== 2×2 SKILLS GRID WITH CONCENTRIC CENTER MEDALLION ===== */}
      <div className="relative">
        {/* CENTER ELEMENT: Red Circle -> Blue Circle -> Octagon (Untouched size) */}
        <div className="hidden lg:flex absolute inset-0 pointer-events-none z-20 items-center justify-center">
          <div className="relative w-[340px] h-[340px] flex items-center justify-center">
            {/* Background watermark spider */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
              <SpidyLogo size={240} color="#DF1F2D" glow={false} />
            </div>

            {/* CONCENTRIC NESTING:
                Outer Red Circle -> Middle Blue Circle -> Inner Octagon (Full 88px size)
            */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative flex items-center justify-center pointer-events-auto"
            >
              {/* Outer ambient soft fading glow */}
              <div
                className="absolute -inset-12 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, rgba(223, 31, 45, 0.22) 42%, rgba(223, 31, 45, 0.05) 70%, transparent 85%)',
                  filter: 'blur(8px)',
                }}
              />

              {/* 1. OUTER RED CIRCLE with smooth fading shadow */}
              <div
                className="w-[152px] h-[152px] rounded-full flex items-center justify-center relative transition-all"
                style={{
                  border: '1.8px solid #DF1F2D',
                  background:
                    'radial-gradient(circle, rgba(223, 31, 45, 0.08) 0%, rgba(223, 31, 45, 0.03) 60%, transparent 100%)',
                  boxShadow:
                    '0 0 15px rgba(223, 31, 45, 0.65), 0 0 35px rgba(223, 31, 45, 0.35), 0 0 65px rgba(223, 31, 45, 0.18), inset 0 0 18px rgba(223, 31, 45, 0.25)',
                }}
              >
                {/* 2. MIDDLE BLUE CIRCLE with smooth fading shadow */}
                <div
                  className="w-[120px] h-[120px] rounded-full flex items-center justify-center relative transition-all"
                  style={{
                    border: '1.8px solid #38bdf8',
                    background:
                      'radial-gradient(circle, rgba(56, 189, 248, 0.1) 0%, rgba(56, 189, 248, 0.03) 60%, transparent 100%)',
                    boxShadow:
                      '0 0 12px rgba(56, 189, 248, 0.7), 0 0 28px rgba(56, 189, 248, 0.35), 0 0 50px rgba(56, 189, 248, 0.15), inset 0 0 14px rgba(56, 189, 248, 0.22)',
                  }}
                >
                  {/* 3. INNER OCTAGON (Inside Blue Circle, does NOT lose its size: 88px x 88px) */}
                  <div
                    className="relative w-[88px] h-[88px] flex items-center justify-center"
                    style={{
                      clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
                      background: 'linear-gradient(135deg, rgba(223,31,45,0.6) 0%, rgba(223,31,45,0.2) 100%)',
                      padding: '2px',
                      boxShadow: '0 0 20px rgba(223,31,45,0.45)',
                    }}
                  >
                    {/* Inner Octagon Body */}
                    <div
                      className="w-full h-full flex items-center justify-center relative"
                      style={{
                        clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
                        background: '#070A12',
                      }}
                    >
                      {/* Subtle concentric rings inside the octagon */}
                      <div className="absolute inset-1.5 rounded-full border border-[#DF1F2D]/20 pointer-events-none" />
                      <div className="absolute inset-3 rounded-full border border-[#DF1F2D]/15 border-dashed pointer-events-none" />

                      {/* SPIDER-MAN LOGO (Untouched, glowing red) */}
                      <div className="relative z-10 transition-transform duration-300 hover:scale-110">
                        <SpidyLogo size={50} color="#DF1F2D" glow={true} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 4 CARDS GRID (Properly spaced so the concentric circles have plenty of breathing room) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-x-36 xl:gap-x-44 lg:gap-y-24 xl:gap-y-28">
          {skillsSections.map((sec, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.12 }}
              className="relative rounded-2xl overflow-hidden bg-[#080C16]"
              style={{
                border: `1px solid ${sec.accentColor}30`,
                boxShadow: `0 8px 30px rgba(0,0,0,0.5), inset 0 1px 0 ${sec.accentColor}15`,
              }}
            >
              {/* Corner accent bracket */}
              <div
                className="absolute top-0 right-0 w-5 h-5 pointer-events-none"
                style={{
                  borderTop: `2px solid ${sec.accentColor}`,
                  borderRight: `2px solid ${sec.accentColor}`,
                }}
              />

              <div className="p-5 sm:p-6">
                {/* Card Header */}
                <div
                  className="flex items-start justify-between mb-4 pb-3.5"
                  style={{ borderBottom: `1px solid ${sec.accentColor}18` }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-mono font-bold text-xs"
                      style={{
                        background: `${sec.accentColor}15`,
                        border: `1px solid ${sec.accentColor}40`,
                        color: sec.accentColor,
                      }}
                    >
                      {sec.categoryIcon}
                    </div>
                    <div>
                      <h2
                        className="text-base sm:text-lg font-bold font-heading leading-snug"
                        style={{ color: sec.accentColor }}
                      >
                        {sec.category}
                      </h2>
                      <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                        {sec.subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    className="text-sm font-mono font-bold mt-1 select-none"
                    style={{ color: `${sec.accentColor}60` }}
                  >
                    {sec.cornerLabel}
                  </span>
                </div>

                {/* Skills List */}
                <div className="space-y-0">
                  {sec.skills.map((skill, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between gap-3 py-2 px-1 group transition-colors hover:bg-white/[0.02] rounded"
                      style={{
                        borderBottom:
                          i < sec.skills.length - 1 ? '1px solid rgba(148,163,184,0.06)' : 'none',
                      }}
                    >
                      {/* Left: Skill Icon + Name */}
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <span className="shrink-0 flex items-center justify-center w-5 h-5">
                          {skill.icon}
                        </span>
                        <span className="text-xs sm:text-[13px] font-medium text-slate-200 font-mono truncate">
                          {skill.name}
                        </span>
                      </div>

                      {/* Right: Dots Indicator + Pill Level Badge */}
                      <div className="flex items-center gap-4 shrink-0">
                        <DotMeter filled={skill.dots} color={sec.accentColor} />

                        <span
                          className="text-[9px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded border"
                          style={{
                            color: sec.accentColor,
                            borderColor: `${sec.accentColor}50`,
                            backgroundColor: `${sec.accentColor}10`,
                          }}
                        >
                          {skill.level}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ===== BOTTOM QUOTE ===== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex items-center justify-center gap-3 mt-14 text-center"
      >
        <span className="font-mono text-xs text-[#DF1F2D]/50">&lt;---&gt;</span>
        <p className="text-xs sm:text-sm font-mono text-slate-400">
          " With great{' '}
          <span className="text-[#DF1F2D] font-semibold">code</span>{' '}
          comes great{' '}
          <span className="text-[#38bdf8] font-semibold">responsibility.</span>{' '}
          "
        </p>
        <span className="font-mono text-xs text-[#DF1F2D]/50">&lt;---&gt;</span>
      </motion.div>
    </div>
  );
}
