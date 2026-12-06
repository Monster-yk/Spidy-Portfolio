import { motion } from 'framer-motion';
import {
  FileText,
  ShieldCheck,
  Lock,
  Download,
  Clock,
  Calendar,
  GraduationCap,
  BookOpen,
  School,
  Star,
  Monitor,
  ShieldAlert,
  Users,
  ArrowUpRight,
} from 'lucide-react';

/* ===== SPIDER EMBLEM SVG (Pixel-Accurate Silhouette) ===== */
function SpidyEmblem({ size = 40, color = '#DF1F2D', glow = true, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      style={glow ? { filter: `drop-shadow(0 0 10px ${color}) drop-shadow(0 0 20px ${color}80)` } : {}}
    >
      {/* Spider Head */}
      <path d="M50 16 L56 24 L44 24 Z" fill={color} />
      {/* Thorax */}
      <path d="M50 26 L55 35 L45 35 Z" fill={color} />
      {/* Abdomen */}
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

/* ===== 3D CYBERNETIC DOSSIER BOOK (Flawless 3D Perspective) ===== */
function CyberResumeBook() {
  return (
    <div
      className="relative w-44 h-52 sm:w-48 sm:h-56 flex items-center justify-center shrink-0 select-none my-2 sm:my-0"
      style={{ perspective: '900px' }}
    >
      {/* Ground Glow and Contact Shadow */}
      <div className="absolute -bottom-3 w-40 h-10 bg-[#DF1F2D]/40 rounded-[50%] blur-xl pointer-events-none" />
      <div className="absolute -bottom-1 w-32 h-5 bg-[#DF1F2D]/60 rounded-[50%] blur-md pointer-events-none" />
      <div className="absolute -bottom-0.5 w-36 h-6 bg-black/80 rounded-[50%] blur-[4px] pointer-events-none" />

      {/* 3D Floating Book Container */}
      <motion.div
        className="relative w-[130px] sm:w-[142px] h-[174px] sm:h-[190px] cursor-pointer"
        style={{
          transformStyle: 'preserve-3d',
          transform: 'rotateY(-24deg) rotateX(13deg) rotateZ(-2deg)',
        }}
        animate={{
          y: [0, -7, 0],
          rotateY: [-24, -19, -24],
          rotateX: [13, 15, 13],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileHover={{
          scale: 1.04,
          rotateY: -14,
          rotateX: 9,
          transition: { duration: 0.3 },
        }}
      >
        {/* BACK COVER (Z = -11px) */}
        <div
          className="absolute inset-0 rounded-r-md bg-[#070b13] border-2 border-[#DF1F2D]/40 shadow-[0_0_15px_rgba(223,31,45,0.2)]"
          style={{ transform: 'translateZ(-11px)' }}
        />

        {/* LEFT FACE: SPINE (Width = 22px, centered at left edge, Z = [-11px, +11px]) */}
        <div
          className="absolute top-0 bottom-0 w-[22px] bg-gradient-to-r from-[#070a12] via-[#172032] to-[#0c111c] border-y-2 border-l-2 border-[#DF1F2D]/80 rounded-l-[3px] flex items-center justify-center overflow-hidden"
          style={{
            left: '-11px',
            transform: 'rotateY(-90deg)',
          }}
        >
          {/* Glowing Red Spine Crease Line */}
          <div className="w-[1.5px] h-full bg-[#DF1F2D] shadow-[0_0_6px_#DF1F2D]" />
        </div>

        {/* RIGHT FACE: PAGE BLOCK (Width = 22px, centered at right edge, Z = [-11px, +11px]) */}
        <div
          className="absolute top-0 bottom-0 w-[22px] bg-[#0c101a] border-y border-r border-slate-700/60 overflow-hidden flex flex-col justify-center"
          style={{
            right: '-11px',
            transform: 'rotateY(90deg)',
            backgroundImage:
              'repeating-linear-gradient(to bottom, #1f293d 0px, #1f293d 1px, #0a0e17 1px, #0a0e17 3.5px)',
          }}
        >
          {/* Glowing Red Ribbon Bookmark in Page Trim */}
          <div className="w-full h-[2.5px] bg-[#DF1F2D] shadow-[0_0_8px_#DF1F2D]" />
        </div>

        {/* BOTTOM FACE: PAGE BLOCK (Height = 22px, centered at bottom edge, Z = [-11px, +11px]) */}
        <div
          className="absolute left-0 right-0 h-[22px] bg-[#0c101a] border-x border-b border-slate-700/60 overflow-hidden flex items-center justify-center"
          style={{
            bottom: '-11px',
            transform: 'rotateX(-90deg)',
            backgroundImage:
              'repeating-linear-gradient(to right, #1f293d 0px, #1f293d 1px, #0a0e17 1px, #0a0e17 3.5px)',
          }}
        >
          <div className="h-full w-[2.5px] bg-[#DF1F2D] shadow-[0_0_8px_#DF1F2D]" />
        </div>

        {/* TOP FACE: PAGE BLOCK (Height = 22px, centered at top edge, Z = [-11px, +11px]) */}
        <div
          className="absolute left-0 right-0 h-[22px] bg-[#0a0d16] border-x border-slate-800 overflow-hidden"
          style={{
            top: '-11px',
            transform: 'rotateX(90deg)',
            backgroundImage:
              'repeating-linear-gradient(to right, #182030 0px, #182030 1px, #070a10 1px, #070a10 3.5px)',
          }}
        />

        {/* FRONT COVER (Z = +11px) */}
        <div
          className="absolute inset-0 rounded-r-md bg-gradient-to-br from-[#1a2133] via-[#0d121e] to-[#070a12] border-2 border-[#DF1F2D] shadow-[0_0_20px_rgba(223,31,45,0.7),inset_0_0_22px_rgba(223,31,45,0.25)] flex items-center justify-center p-3 overflow-hidden"
          style={{ transform: 'translateZ(11px)' }}
        >
          {/* Subtle Ambient Red Glow Behind Spider on Cover */}
          <div className="absolute w-24 h-24 bg-[#DF1F2D]/25 rounded-full blur-xl pointer-events-none" />

          {/* Cybernetic Inner Border Frame */}
          <div className="absolute inset-2 sm:inset-2.5 border border-[#DF1F2D]/60 rounded-sm pointer-events-none">
            {/* 4 Glowing Corner Rivets */}
            <div className="absolute -top-1 -left-1 w-2 h-2 rounded-full bg-[#ff4d5a] shadow-[0_0_6px_#ff4d5a]" />
            <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#ff4d5a] shadow-[0_0_6px_#ff4d5a]" />
            <div className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-[#ff4d5a] shadow-[0_0_6px_#ff4d5a]" />
            <div className="absolute -bottom-1 -right-1 w-2 h-2 rounded-full bg-[#ff4d5a] shadow-[0_0_6px_#ff4d5a]" />
          </div>

          {/* Centered Glowing Red Spider Emblem */}
          <div className="relative z-10">
            <SpidyEmblem size={54} color="#ff2b3d" glow={true} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ===== LINKEDIN ICON ===== */
function LinkedInIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="shrink-0">
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        d="M8.2 19V9.8H5.1V19H8.2ZM6.6 8.5C7.7 8.5 8.4 7.8 8.4 6.8C8.4 5.8 7.7 5.1 6.6 5.1C5.5 5.1 4.8 5.8 4.8 6.8C4.8 7.8 5.5 8.5 6.6 8.5ZM19.2 19V13.8C19.2 11.2 17.8 10 16 10C14.5 10 13.9 10.8 13.5 11.4V10.2H10.5C10.5 11.1 10.5 19 10.5 19H13.6V14.1C13.6 13.8 13.6 13.5 13.7 13.3C14 12.6 14.6 11.8 15.6 11.8C17 11.8 17.5 12.9 17.5 14.5V19H19.2Z"
        fill="white"
      />
    </svg>
  );
}

/* ===== DECORATIVE CORNER SPIDER WEB SVG ===== */
function CornerSpiderWeb() {
  return (
    <div className="absolute top-0 right-0 w-80 sm:w-96 h-80 sm:h-96 pointer-events-none z-0 overflow-hidden opacity-40">
      <svg viewBox="0 0 300 300" fill="none" className="w-full h-full">
        {/* Radial Web Strands from Top Right Corner (300, 0) */}
        <line x1="300" y1="0" x2="0" y2="300" stroke="#447BBE" strokeWidth="0.75" strokeOpacity="0.6" />
        <line x1="300" y1="0" x2="60" y2="300" stroke="#DF1F2D" strokeWidth="0.75" strokeOpacity="0.6" />
        <line x1="300" y1="0" x2="130" y2="300" stroke="#447BBE" strokeWidth="0.75" strokeOpacity="0.5" />
        <line x1="300" y1="0" x2="200" y2="300" stroke="#DF1F2D" strokeWidth="0.75" strokeOpacity="0.5" />
        <line x1="300" y1="0" x2="0" y2="200" stroke="#447BBE" strokeWidth="0.75" strokeOpacity="0.5" />
        <line x1="300" y1="0" x2="0" y2="120" stroke="#DF1F2D" strokeWidth="0.75" strokeOpacity="0.6" />
        <line x1="300" y1="0" x2="0" y2="50" stroke="#447BBE" strokeWidth="0.75" strokeOpacity="0.6" />

        {/* Concentric Web Arcs */}
        <path d="M300 50 Q260 50 250 0" stroke="#447BBE" strokeWidth="0.75" strokeOpacity="0.7" fill="none" />
        <path d="M300 90 Q220 90 210 0" stroke="#DF1F2D" strokeWidth="0.75" strokeOpacity="0.7" fill="none" />
        <path d="M300 135 Q180 135 165 0" stroke="#447BBE" strokeWidth="0.75" strokeOpacity="0.6" fill="none" />
        <path d="M300 185 Q135 185 115 0" stroke="#DF1F2D" strokeWidth="0.75" strokeOpacity="0.6" fill="none" />
        <path d="M300 240 Q85 240 60 0" stroke="#447BBE" strokeWidth="0.75" strokeOpacity="0.5" fill="none" />
        <path d="M300 300 Q30 300 0 0" stroke="#DF1F2D" strokeWidth="0.75" strokeOpacity="0.5" fill="none" />
        <path d="M220 300 Q0 240 0 70" stroke="#447BBE" strokeWidth="0.75" strokeOpacity="0.4" fill="none" />
      </svg>
    </div>
  );
}

/* ===== MAIN RESUME PAGE ===== */
export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#06080F] pt-8 sm:pt-10 pb-20 px-4 sm:px-8 max-w-[1340px] mx-auto relative z-10">
      {/* Spider-Verse Web Texture in Top Right */}
      <CornerSpiderWeb />

      {/* Atmospheric Center Spider Watermark Behind Cards */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 pointer-events-none z-0 opacity-[0.14] select-none">
        <SpidyEmblem size={520} color="#DF1F2D" glow={false} />
      </div>

      {/* Top Ambient Glow behind header */}
      <div className="absolute top-6 left-1/4 w-96 h-44 bg-[#DF1F2D]/12 blur-[100px] pointer-events-none" />

      {/* ===== SECTION HEADER (Left-Aligned, Pixel-Matched) ===== */}
      <div className="relative z-10 mb-8 sm:mb-9">
        {/* Curriculum Vitae Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#DF1F2D]/10 border border-[#DF1F2D]/40 text-[#DF1F2D] text-[11px] font-mono font-bold tracking-wider uppercase mb-3">
          <FileText size={13} className="text-[#DF1F2D]" />
          <span>Curriculum Vitae</span>
        </div>

        {/* Page Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-heading leading-tight mb-2.5"
        >
          Resume & <span className="text-[#DF1F2D]">Education</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="text-slate-400 text-sm sm:text-base font-normal tracking-wide"
        >
          Academic milestones, official resume, and verified achievements.
        </motion.p>
      </div>

      {/* ===== TOP SPLIT: OFFICIAL DOCUMENT & ACADEMIC TIMELINE ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 relative z-10 items-stretch">
        {/* LEFT CARD: OFFICIAL DOCUMENT / RESUME 2026 */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-6 rounded-2xl bg-[#080d1a]/85 backdrop-blur-md border border-[#DF1F2D]/35 p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between shadow-[0_0_30px_rgba(223,31,45,0.08)] group hover:border-[#DF1F2D]/55 transition-all"
        >
          {/* Subtle Ambient Red Glow Inside Left Card */}
          <div className="absolute top-0 left-0 w-56 h-56 bg-[#DF1F2D]/8 rounded-full blur-3xl pointer-events-none" />

          {/* Top Badges Row */}
          <div className="flex items-center justify-between pb-3 relative z-10">
            <div className="flex items-center gap-1.5 text-[#DF1F2D] text-[11px] font-mono font-semibold tracking-wider uppercase">
              <ShieldCheck size={14} className="text-[#DF1F2D]" />
              <span>Official Document</span>
            </div>

            <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-mono font-medium tracking-wider uppercase">
              <Lock size={12} className="text-slate-400" />
              <span>Confidential</span>
            </div>
          </div>

          {/* Middle Content: 3D Book Graphic + Information */}
          <div className="flex flex-col sm:flex-row items-center gap-6 my-auto py-2 relative z-10">
            {/* 3D Isometric Dossier Book Graphic */}
            <CyberResumeBook />

            {/* Resume Info & Buttons */}
            <div className="flex-1 text-left">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug font-heading">
                Yuvraj Karmarkar — Resume 2026
              </h2>

              <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
                Full-stack engineering telemetry, security research audits, and VJTI Computer Engineering records.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 mt-5">
                <a
                  href="/Yuvraj_Resume.pdf"
                  download="Yuvraj_Karmarkar_Resume_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#DF1F2D] to-[#B11313] hover:from-[#f32635] hover:to-[#c41515] transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(223,31,45,0.45)] hover:shadow-[0_0_26px_rgba(223,31,45,0.65)] hover:scale-[1.02] no-underline"
                >
                  <Download size={14} className="text-white" />
                  <span>Download PDF</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/yuvraj-karmarkar-124740276/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 bg-[#0B1020]/90 border border-slate-700/80 hover:border-[#0077B5] hover:bg-[#0077B5]/15 hover:text-white transition-all flex items-center gap-2 no-underline hover:scale-[1.02]"
                >
                  <LinkedInIcon size={14} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Footer Timestamp */}
          <div className="pt-4 flex items-center gap-2 text-slate-400 text-xs relative z-10">
            <Clock size={13} className="text-slate-400" />
            <span>Last updated: May 18, 2025</span>
          </div>
        </motion.div>

        {/* RIGHT CARD: ACADEMIC TIMELINE */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="lg:col-span-6 rounded-2xl bg-[#080d1a]/85 backdrop-blur-md border border-[#447BBE]/25 p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between shadow-[0_0_30px_rgba(68,123,190,0.06)] group hover:border-[#447BBE]/45 transition-all"
        >
          {/* Blue Cyber Grid / Web Accent in top right */}
          <div className="absolute top-0 right-0 w-44 h-44 pointer-events-none opacity-20">
            <svg viewBox="0 0 100 100" fill="none" stroke="#447BBE" strokeWidth="0.6">
              <path d="M0,0 L100,100 M25,0 L100,75 M50,0 L100,50 M75,0 L100,25 M0,25 L75,100 M0,50 L50,100 M0,75 L25,100" />
              <circle cx="100" cy="0" r="30" strokeDasharray="2,2" />
              <circle cx="100" cy="0" r="60" strokeDasharray="2,2" />
            </svg>
          </div>

          {/* Header Title */}
          <div className="flex items-center gap-2 text-[#447BBE] text-xs font-mono font-bold tracking-wider uppercase mb-5 relative z-10">
            <Calendar size={15} className="text-[#447BBE]" />
            <span>Academic Timeline</span>
          </div>

          {/* Vertical Timeline List */}
          <div className="relative pl-6 space-y-5 my-auto z-10">
            {/* Vertical Connecting Line */}
            <div className="absolute left-[7px] top-2 bottom-2 w-[1.5px] bg-slate-800" />

            {/* Timeline Item 1: B.Tech */}
            <div className="relative">
              {/* Red Glowing Node Dot */}
              <div className="absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full bg-[#DF1F2D] ring-4 ring-[#DF1F2D]/20 shadow-[0_0_10px_#DF1F2D]" />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-white font-bold text-sm sm:text-[15px] tracking-tight">
                    Bachelor of Technology in Computer Engineering
                  </h3>
                  <p className="text-[#5896E6] text-xs font-medium mt-0.5">
                    Veermata Jijabai Technological Institute (VJTI), Mumbai
                  </p>
                </div>

                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold tracking-wide border border-red-500/40 bg-red-500/10 text-red-400 shrink-0">
                  2022 — 2026
                </span>
              </div>

              <div className="flex items-start gap-1.5 text-xs text-slate-400 mt-2 leading-relaxed">
                <span className="text-red-500 font-bold shrink-0">›</span>
                <span>Core coursework: DSA, Operating Systems, DBMS, Computer Networks, Network Security.</span>
              </div>
            </div>

            {/* Timeline Item 2: Class XII */}
            <div className="relative">
              {/* Blue Glowing Node Dot */}
              <div className="absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full bg-[#447BBE] ring-4 ring-[#447BBE]/20 shadow-[0_0_10px_#447BBE]" />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-white font-bold text-sm sm:text-[15px] tracking-tight">
                    Higher Secondary Certificate (Class XII)
                  </h3>
                  <p className="text-[#5896E6] text-xs font-medium mt-0.5">
                    Vidyamandir Jr. College
                  </p>
                </div>

                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold tracking-wide border border-[#447BBE]/40 bg-[#447BBE]/10 text-[#7BA7DB] shrink-0">
                  2020 — 2022
                </span>
              </div>

              <div className="flex items-start gap-1.5 text-xs text-slate-400 mt-2 leading-relaxed">
                <span className="text-[#447BBE] font-bold shrink-0">›</span>
                <span>Focus in Physics, Chemistry, Mathematics, and Computer Science.</span>
              </div>
            </div>

            {/* Timeline Item 3: Class X */}
            <div className="relative">
              {/* Red Glowing Node Dot */}
              <div className="absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full bg-[#DF1F2D] ring-4 ring-[#DF1F2D]/20 shadow-[0_0_10px_#DF1F2D]" />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-white font-bold text-sm sm:text-[15px] tracking-tight">
                    Secondary School Certificate (Class X)
                  </h3>
                  <p className="text-[#5896E6] text-xs font-medium mt-0.5">
                    Ideal English School
                  </p>
                </div>

                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold tracking-wide border border-red-500/40 bg-red-500/10 text-red-400 shrink-0">
                  2020
                </span>
              </div>

              <div className="flex items-start gap-1.5 text-xs text-slate-400 mt-2 leading-relaxed">
                <span className="text-red-500 font-bold shrink-0">›</span>
                <span>Graduated with distinction and academic honors.</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ===== SECTION 2: ACADEMIC MILESTONES (3 Cards Grid) ===== */}
      <div className="mb-10 relative z-10">
        {/* Section Heading */}
        <div className="flex items-center gap-2 text-[#DF1F2D] text-xs font-mono font-bold tracking-widest uppercase mb-4">
          <GraduationCap size={16} className="text-[#DF1F2D]" />
          <span>Academic Milestones</span>
        </div>

        {/* 3 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Milestone Card 1: B.Tech (Red Accent) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.12 }}
            className="rounded-2xl bg-[#080d1a]/85 backdrop-blur-md border border-red-500/30 p-5 sm:p-6 relative overflow-hidden flex flex-col justify-between group hover:border-red-500/50 shadow-[0_0_20px_rgba(223,31,45,0.06)] transition-all"
          >
            <div>
              {/* Icon & Date Badge Row */}
              <div className="flex items-center justify-between gap-3">
                <div className="w-10 h-10 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-[#DF1F2D]">
                  <BookOpen size={18} />
                </div>

                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold tracking-wide border border-red-500/40 bg-red-500/10 text-red-400 shrink-0">
                  2022 — 2026
                </span>
              </div>

              {/* Title & Institution */}
              <h3 className="text-white font-bold text-sm sm:text-[15px] mt-4 tracking-tight leading-snug">
                Bachelor of Technology in Computer Engineering
              </h3>
              <p className="text-[#5896E6] text-xs font-medium mt-1">
                Veermata Jijabai Technological Institute (VJTI), Mumbai
              </p>
            </div>

            <div>
              {/* Divider */}
              <div className="border-b border-slate-800/80 my-4" />

              {/* Bullet */}
              <div className="flex items-start gap-1.5 text-xs text-slate-400 leading-relaxed">
                <span className="text-red-500 font-bold shrink-0">›</span>
                <span>Core coursework: DSA, Operating Systems, DBMS, Computer Networks, Network Security.</span>
              </div>
            </div>
          </motion.div>

          {/* Milestone Card 2: Class XII (Blue Accent) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.16 }}
            className="rounded-2xl bg-[#080d1a]/85 backdrop-blur-md border border-[#447BBE]/30 p-5 sm:p-6 relative overflow-hidden flex flex-col justify-between group hover:border-[#447BBE]/50 shadow-[0_0_20px_rgba(68,123,190,0.06)] transition-all"
          >
            <div>
              {/* Icon & Date Badge Row */}
              <div className="flex items-center justify-between gap-3">
                <div className="w-10 h-10 rounded-full bg-[#447BBE]/10 border border-[#447BBE]/30 flex items-center justify-center text-[#447BBE]">
                  <BookOpen size={18} />
                </div>

                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold tracking-wide border border-[#447BBE]/40 bg-[#447BBE]/10 text-[#7BA7DB] shrink-0">
                  2020 — 2022
                </span>
              </div>

              {/* Title & Institution */}
              <h3 className="text-white font-bold text-sm sm:text-[15px] mt-4 tracking-tight leading-snug">
                Higher Secondary Certificate (Class XII)
              </h3>
              <p className="text-[#5896E6] text-xs font-medium mt-1">
                Vidyamandir Jr. College
              </p>
            </div>

            <div>
              {/* Divider */}
              <div className="border-b border-slate-800/80 my-4" />

              {/* Bullet */}
              <div className="flex items-start gap-1.5 text-xs text-slate-400 leading-relaxed">
                <span className="text-[#447BBE] font-bold shrink-0">›</span>
                <span>Focus in Physics, Chemistry, Mathematics, and Computer Science.</span>
              </div>
            </div>
          </motion.div>

          {/* Milestone Card 3: Class X (Red Accent) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.2 }}
            className="rounded-2xl bg-[#080d1a]/85 backdrop-blur-md border border-red-500/30 p-5 sm:p-6 relative overflow-hidden flex flex-col justify-between group hover:border-red-500/50 shadow-[0_0_20px_rgba(223,31,45,0.06)] transition-all"
          >
            <div>
              {/* Icon & Date Badge Row */}
              <div className="flex items-center justify-between gap-3">
                <div className="w-10 h-10 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-[#DF1F2D]">
                  <School size={18} />
                </div>

                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold tracking-wide border border-red-500/40 bg-red-500/10 text-red-400 shrink-0">
                  2020
                </span>
              </div>

              {/* Title & Institution */}
              <h3 className="text-white font-bold text-sm sm:text-[15px] mt-4 tracking-tight leading-snug">
                Secondary School Certificate (Class X)
              </h3>
              <p className="text-[#5896E6] text-xs font-medium mt-1">
                Ideal English School
              </p>
            </div>

            <div>
              {/* Divider */}
              <div className="border-b border-slate-800/80 my-4" />

              {/* Bullet */}
              <div className="flex items-start gap-1.5 text-xs text-slate-400 leading-relaxed">
                <span className="text-red-500 font-bold shrink-0">›</span>
                <span>Graduated with distinction and academic honors.</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ===== SECTION 3: VERIFIED HIGHLIGHTS (3 Cards Grid) ===== */}
      <div className="relative z-10">
        {/* Section Heading */}
        <div className="flex items-center gap-2 text-[#447BBE] text-xs font-mono font-bold tracking-widest uppercase mb-4">
          <Star size={16} className="text-[#447BBE]" />
          <span>Verified Highlights</span>
        </div>

        {/* 3 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Highlight Card 1: 3 Production Portals */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.24 }}
            className="rounded-2xl bg-[#080d1a]/85 backdrop-blur-md border border-red-500/30 p-5 flex items-start gap-4 relative group hover:border-red-500/55 shadow-[0_0_20px_rgba(223,31,45,0.06)] transition-all"
          >
            {/* Left Circular Red Icon Badge */}
            <div className="w-11 h-11 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-[#DF1F2D] shrink-0 mt-0.5">
              <Monitor size={20} />
            </div>

            {/* Right Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-white font-bold text-sm sm:text-[15px] tracking-tight leading-snug">
                  3 Production Portals @ VJTI
                </h3>
                <ArrowUpRight
                  size={16}
                  className="text-[#DF1F2D] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 mt-0.5"
                />
              </div>

              <p className="text-slate-400 text-xs leading-relaxed mt-1.5">
                Architected faculty leave, PhD reviews, and attendance platforms serving 500+ users.
              </p>
            </div>
          </motion.div>

          {/* Highlight Card 2: 15+ Binary Vulnerability Audits */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.28 }}
            className="rounded-2xl bg-[#080d1a]/85 backdrop-blur-md border border-[#447BBE]/30 p-5 flex items-start gap-4 relative group hover:border-[#447BBE]/55 shadow-[0_0_20px_rgba(68,123,190,0.06)] transition-all"
          >
            {/* Left Circular Blue Icon Badge */}
            <div className="w-11 h-11 rounded-full bg-[#447BBE]/10 border border-[#447BBE]/30 flex items-center justify-center text-[#447BBE] shrink-0 mt-0.5">
              <ShieldAlert size={20} />
            </div>

            {/* Right Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-white font-bold text-sm sm:text-[15px] tracking-tight leading-snug">
                  15+ Binary Vulnerability Audits
                </h3>
                <ArrowUpRight
                  size={16}
                  className="text-[#447BBE] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 mt-0.5"
                />
              </div>

              <p className="text-slate-400 text-xs leading-relaxed mt-1.5">
                Reverse-engineered Windows binaries for local privilege escalation vectors at CNDS CoE.
              </p>
            </div>
          </motion.div>

          {/* Highlight Card 3: Collegiate Contest Organization */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.32 }}
            className="rounded-2xl bg-[#080d1a]/85 backdrop-blur-md border border-red-500/30 p-5 flex items-start gap-4 relative group hover:border-red-500/55 shadow-[0_0_20px_rgba(223,31,45,0.06)] transition-all"
          >
            {/* Left Circular Red Icon Badge */}
            <div className="w-11 h-11 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-[#DF1F2D] shrink-0 mt-0.5">
              <Users size={20} />
            </div>

            {/* Right Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-white font-bold text-sm sm:text-[15px] tracking-tight leading-snug">
                  Collegiate Contest Organization
                </h3>
                <ArrowUpRight
                  size={16}
                  className="text-[#DF1F2D] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 mt-0.5"
                />
              </div>

              <p className="text-slate-400 text-xs leading-relaxed mt-1.5">
                Conducted 3 competitive coding contests with 100+ participants as CoC Core member.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

