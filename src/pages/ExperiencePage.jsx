import { motion } from 'framer-motion';
import experienceSpiderArt from '../assets/experience_spider_art.png';
import { Briefcase, Shield, Users, Calendar, MapPin } from 'lucide-react';

const experienceList = [
  {
    role: 'Software Development Engineer Intern',
    badge: 'Full-Stack SDE',
    company: 'Veermata Jijabai Technological Institute (VJTI)',
    location: 'Mumbai, India',
    period: 'May 2025 – Jul 2025',
    theme: 'red',
    icon: <Briefcase size={20} />,
    highlights: [
      'Architected and deployed 3 production MERN web portals: Faculty Leave Management, PhD Student Progress Review Pipeline, and Real-time Departmental Attendance System.',
      'Delivered seamless zero-downtime operation for 500+ active faculty members and students across institute departments.',
      'Engineered optimized administrative approval workflows that reduced manual processing turnaround by 66%.',
      'Implemented enterprise JWT authentication paired with 5-tier Role-Based Access Control (RBAC).',
    ],
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Auth',
      'RBAC',
      'REST APIs',
      'Tailwind CSS',
    ],
  },
  {
    role: 'Center of Excellence in CNDS, VJTI',
    badge: 'Cybersecurity Research Intern',
    company: '',
    location: 'Mumbai, India',
    period: 'Jan 2025 – Feb 2025',
    theme: 'blue',
    icon: <Shield size={20} />,
    highlights: [
      'Reverse-engineered 15+ complex Windows 32/64-bit binaries using Ghidra and IDA Pro.',
      'Identified and demonstrated 8 local privilege escalation (LPE) vectors and architectural bypasses.',
      'Documented and patched 12 critical vulnerability attack surfaces with formal mitigation briefs.',
    ],
    tech: [
      'Ghidra',
      'IDA Pro',
      'Binary Analysis',
      'Reverse Engineering',
      'Assembly x86/x64',
      'Privilege Escalation',
      'Linux',
      'Security Research',
    ],
  },
  {
    role: 'Community of Coders (CoC), VJTI',
    badge: 'Core Technical Member',
    company: '',
    location: 'Mumbai, India',
    period: '2024 – Present',
    theme: 'red',
    icon: <Users size={20} />,
    highlights: [
      'Spearheaded 3 collegiate algorithmic contests with 100+ active competitive participants.',
      'Conducted hands-on bootcamps on full-stack architecture, Git workflows, and data structure patterns.',
    ],
    tech: ['C++', 'Python', 'Git', 'Linux', 'DSA', 'Algorithms'],
  },
];

export default function ExperiencePage() {
  return (
    <div className="min-h-screen pb-24 px-4 sm:px-6 md:px-8 lg:px-12 max-w-7xl mx-auto relative z-10">
      {/* ============================================================
          TOP HEADER SECTION (MATCHING REFERENCE MOCKUP EXACTLY)
      ============================================================ */}
      <section className="pt-8 pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 relative min-h-[180px] md:min-h-[220px] overflow-visible">
        {/* Left: Heading & Subtitle */}
        <div className="text-left z-20 max-w-xl relative">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-none mb-3 font-heading"
          >
            <span className="text-white">Work </span>
            <span className="text-[#DF1F2D]">Experience</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-slate-300 text-xs sm:text-sm leading-relaxed"
          >
            Full-stack development, security research, and
            <br className="hidden sm:block" />
            technical leadership roles.
          </motion.p>
        </div>

        {/* Right: Hanging Glowing Spider City Illustration */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="hidden md:block absolute -right-8 -top-4 pointer-events-none z-10"
        >
          <div className="relative">
            <img
              src={experienceSpiderArt}
              alt="Spider-Man emblem city background"
              className="w-[340px] lg:w-[420px] h-auto object-contain"
              style={{
                filter: 'drop-shadow(0 0 30px rgba(223,31,45,0.5))',
                maskImage: 'radial-gradient(ellipse 70% 70% at 40% 50%, black 30%, transparent 72%)',
                WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 40% 50%, black 30%, transparent 72%)',
              }}
            />
          </div>
        </motion.div>
      </section>

      {/* ============================================================
          TIMELINE ARCHITECTURE (CONTINUOUS LINE + INTERMEDIATE DOTS)
      ============================================================ */}
      <div className="relative mt-2">
        {/* Continuous Left Vertical Timeline Rail */}
        <div
          className="absolute left-[23px] sm:left-[27px] top-6 bottom-10 w-[2px] z-0"
          style={{
            background: 'linear-gradient(180deg, #DF1F2D 0%, #DF1F2D 35%, #447BBE 55%, #DF1F2D 85%, #DF1F2D 100%)',
            boxShadow: '0 0 8px rgba(223, 31, 45, 0.4)',
          }}
        />

        <div className="space-y-10">
          {experienceList.map((exp, idx) => {
            const isRed = exp.theme === 'red';
            const accentColor = isRed ? '#DF1F2D' : '#447BBE';
            const accentBorder = isRed ? 'border-[#DF1F2D]/40' : 'border-[#447BBE]/40';
            const accentGlow = isRed
              ? 'rgba(223, 31, 45, 0.35)'
              : 'rgba(68, 123, 190, 0.35)';

            return (
              <div key={idx} className="relative">
                {/* Intermediate Dot between items */}
                {idx > 0 && (
                  <div
                    className="absolute left-[20px] sm:left-[24px] -top-5 w-2 h-2 rounded-full z-10"
                    style={{
                      backgroundColor: '#DF1F2D',
                      boxShadow: '0 0 8px #DF1F2D',
                    }}
                  />
                )}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="relative flex items-start gap-5 sm:gap-7"
                >
                  {/* Timeline Circular Icon Node */}
                  <div className="relative z-10 shrink-0 mt-3">
                    <div
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border-2 transition-transform hover:scale-105"
                      style={{
                        backgroundColor: '#0A0E1A',
                        borderColor: '#DF1F2D',
                        color: '#DF1F2D',
                        boxShadow: `0 0 16px ${accentGlow}`,
                      }}
                    >
                      {exp.icon}
                    </div>
                  </div>

                  {/* Experience Card */}
                  <div
                    className={`flex-1 rounded-2xl p-5 sm:p-7 border bg-[#0A0E1A] transition-all relative overflow-hidden ${accentBorder} hover:border-opacity-100 shadow-[0_8px_30px_rgba(0,0,0,0.5)]`}
                  >
                    {/* Corner Accent Line */}
                    <div
                      className="absolute top-0 right-0 w-8 h-8 pointer-events-none"
                      style={{
                        borderTop: `2px solid ${accentColor}`,
                        borderRight: `2px solid ${accentColor}`,
                      }}
                    />

                    {/* Card Header: Role & Period */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 mb-5 border-b border-slate-800/80">
                      <div>
                        {/* Top Badge Category */}
                        <span
                          className="text-[11px] font-mono font-bold tracking-wider uppercase block mb-1.5"
                          style={{ color: accentColor }}
                        >
                          {exp.badge}
                        </span>

                        {/* Main Title */}
                        <h2 className="text-lg sm:text-xl font-bold text-white font-heading">
                          {exp.role}
                        </h2>

                        {/* Sub-company & Location */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono mt-1">
                          {exp.company && (
                            <>
                              <span className="text-[#447BBE] font-medium">{exp.company}</span>
                              <span className="text-slate-600">•</span>
                            </>
                          )}
                          <span className="flex items-center gap-1">
                            <MapPin size={12} style={{ color: accentColor }} />
                            <span>{exp.location}</span>
                          </span>
                        </div>
                      </div>

                      {/* Date Pill (Right aligned) */}
                      <div
                        className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg border w-fit shrink-0"
                        style={{
                          backgroundColor: 'rgba(10, 14, 26, 0.8)',
                          borderColor: `${accentColor}40`,
                          color: '#CBD5E1',
                        }}
                      >
                        <Calendar size={13} style={{ color: accentColor }} />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    {/* Card Interior: 2-Column Split */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      {/* Left Column: Key Contributions (7 cols) */}
                      <div className="lg:col-span-7">
                        <h3
                          className="text-[11px] font-mono font-bold uppercase tracking-wider mb-3.5"
                          style={{ color: accentColor }}
                        >
                          KEY CONTRIBUTIONS
                        </h3>
                        <ul className="space-y-2.5">
                          {exp.highlights.map((point, pIdx) => (
                            <li
                              key={pIdx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                            >
                              <span
                                className="font-bold text-base leading-none mt-0.5 shrink-0"
                                style={{ color: accentColor }}
                              >
                                ›
                              </span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Right Column: Technologies (5 cols) */}
                      <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-800/80 pt-4 lg:pt-0 lg:pl-6">
                        <h3
                          className="text-[11px] font-mono font-bold uppercase tracking-wider mb-3.5"
                          style={{ color: accentColor }}
                        >
                          {idx === 2 ? 'TECHNOLOGIES & TOOLS' : 'TECHNOLOGIES'}
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {exp.tech.map((t, tIdx) => (
                            <span
                              key={tIdx}
                              className="spidey-tech-chip text-[11px]"
                              style={{
                                borderColor: `${accentColor}30`,
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}

          {/* Bottom Terminal Dot */}
          <div
            className="ml-[20px] sm:ml-[24px] mt-4 w-2 h-2 rounded-full"
            style={{
              backgroundColor: '#DF1F2D',
              boxShadow: '0 0 8px #DF1F2D',
            }}
          />
        </div>
      </div>
    </div>
  );
}
