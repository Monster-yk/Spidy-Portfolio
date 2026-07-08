import { motion } from 'framer-motion';
import GlitchText from '../components/GlitchText';
import { FloatingSpiders, SpiderMask } from '../components/SpiderSymbols';
import { Code, Blocks, Database, Wrench } from 'lucide-react';

/* RECRUITER PAGE — "CLASSIFIED DOSSIER" style
   Layout: alternating left/right sections with clear offset */

const skillCategories = [
  {
    label: 'Programming Languages',
    color: '#FF4466',
    icon: <Code size={24} />,
    skills: ['C/C++', 'Python', 'JavaScript', 'HTML/CSS'],
  },
  {
    label: 'Frameworks & Libraries',
    color: '#5CB8FF',
    icon: <Blocks size={24} />,
    skills: ['React', 'Node.js', 'Express.js', 'Tailwind CSS', 'Redux Toolkit'],
  },
  {
    label: 'Databases',
    color: '#68D391',
    icon: <Database size={24} />,
    skills: ['MongoDB', 'MySQL'],
  },
  {
    label: 'Tools & Technologies',
    color: '#C084FC',
    icon: <Wrench size={24} />,
    skills: ['Git & GitHub', 'VS Code', 'Burp Suite', 'Ghidra', 'IDA', 'JWT Authentication', 'REST APIs'],
  },
];

const projects = [
  {
    title: 'Daan ',
    description: 'Donation and volunteering platform with optimized backend performance and seamless authentication.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Redux Toolkit'],
    highlights: ['+35% faster API response', '+25% more sign-ins', '-40% auth errors'],
    learned: 'Learned to optimize aggregate pipelines in MongoDB for heavy read queries.',
    status: 'COMPLETED',
    statusColor: '#68D391',
    link: 'https://github.com/Yuvraj2305/Daan',
  },
  {
    title: 'LibertyLedger ',
    description: 'Bail eligibility assessment system for legal case analysis.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    highlights: ['+40% case review speed', '+30% accuracy', 'Led team of 6'],
    learned: 'Mastered designing dynamic rule engines from complex legal parameters.',
    status: 'COMPLETED',
    statusColor: '#68D391',
    link: 'https://github.com/Tej-A5/Bail-',
  },
];

const experience = [
  {
    company: 'VJTI Mumbai',
    role: 'Software Development Engineer Intern',
    duration: 'May 2025 – Jul 2025',
    color: '#FF4466',
    bullets: [
      'Built 3 MERN portals (leave, PhD approvals, attendance)',
      'Served 500+ users across departments',
      'Reduced processing time by 66%',
      'Implemented JWT auth + RBAC (5 roles)',
    ],
  },
  {
    company: 'CoE CNDS, VJTI',
    role: 'Cybersecurity Research Intern',
    duration: 'Jan 2025 – Feb 2025',
    color: '#C084FC',
    bullets: [
      'Reverse engineered 15+ Windows applications',
      'Found 8 privilege escalation vectors',
      'Identified 12 critical security flaws',
    ],
  },
];

const leadership = {
  title: 'Core Member — Community of Coders, VJTI',
  bullets: ['Organized 3 coding contests (100+ participants)', 'Mentored 2 teams successfully'],
};

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };
const fadeLeft = { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const fadeRight = { hidden: { opacity: 0, x: 40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };

function DossierTab({ label, color = '#FF4466' }) {
  return (
    <div className="inline-block px-4 py-1 text-[10px] tracking-[0.3em] uppercase rounded-t-lg -mb-px relative z-10"
      style={{ background: color, color: '#0A0F1E' }}>
      {label}
    </div>
  );
}

function StampBadge({ text, color = '#FF4466' }) {
  return (
    <motion.span
      className="inline-block text-[11px] tracking-[0.15em] px-3 py-1 rounded border-2 uppercase"
      style={{ color, borderColor: color, transform: 'rotate(-3deg)', opacity: 0.9 }}
      animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 3, repeat: Infinity }}>
      {text}
    </motion.span>
  );
}

export default function RecruiterPage() {
  return (
    <div className="min-h-screen pt-24 pb-24 relative overflow-hidden">
      <FloatingSpiders count={5} />
      <div className="fixed inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 30% 20%, rgba(255,68,102,0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 70%, rgba(92,184,255,0.08) 0%, transparent 50%)' }} />

      <motion.div className="absolute top-40 right-12 pointer-events-none hidden lg:block" style={{ opacity: 0.04 }}
        animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 10, repeat: Infinity }}>
        <SpiderMask size={180} color="rgba(255,68,102,0.1)" />
      </motion.div>

      {/* DOSSIER HEADER — centered */}
      <motion.div className="text-center mb-24 px-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="h-[1px] flex-1 max-w-24" style={{ background: 'linear-gradient(90deg, transparent, #FF4466)' }} />
          <StampBadge text="CLASSIFIED" />
          <div className="h-[1px] flex-1 max-w-24" style={{ background: 'linear-gradient(90deg, #FF4466, transparent)' }} />
        </div>
        <GlitchText text="MISSION FILES" className="text-5xl sm:text-7xl md:text-8xl text-white text-glow-red block" />
        <motion.div className="w-24 h-[2px] mx-auto mt-4 mb-4"
          style={{ background: 'linear-gradient(90deg, transparent, #FF4466, transparent)' }}
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5 }} />
        <p className="text-gray-400 text-sm">Subject's technical capabilities and operational history.</p>
      </motion.div>

      {/* ===== FILE 001: SKILLS — LEFT SIDE ===== */}
      <motion.section className="mb-28 relative z-10 section-left" initial="hidden" whileInView="show" viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
        <motion.div variants={fadeLeft}>
          <DossierTab label="FILE 001 — TECH ARSENAL" />
          <div className="glass-card p-8 sm:p-10 relative overflow-hidden"
            style={{ borderTop: '3px solid #FF4466' }}>
            <StampBadge text="VERIFIED" color="#68D391" />
            <div className="grid sm:grid-cols-2 gap-8 mt-6">
              {skillCategories.map((cat) => (
                <motion.div key={cat.label} variants={fadeUp}
                  className="p-5 rounded-xl relative overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(90deg, ${cat.color}, transparent)` }} />
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl">{cat.icon}</span>
                    <span className="text-xs tracking-[0.15em] uppercase" style={{ color: cat.color }}>{cat.label}</span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {cat.skills.map((skill) => (
                      <motion.span key={skill}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="text-xs px-3.5 py-2 rounded-lg cursor-hover"
                        style={{ background: `${cat.color}12`, border: `1px solid ${cat.color}25`, color: cat.color }}>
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

      {/* ===== FILE 002: PROJECTS — RIGHT SIDE ===== */}
      <motion.section className="mb-28 relative z-10 section-right" initial="hidden" whileInView="show" viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
        <motion.div variants={fadeRight}>
          <div className="flex justify-end">
            <DossierTab label="FILE 002 — OPERATIONS" color="#5CB8FF" />
          </div>
          <div className="relative" style={{ borderTop: '3px solid #5CB8FF' }}>
            <div className="absolute -right-2 -bottom-2 inset-0 glass-card opacity-30" style={{ transform: 'rotate(1.2deg)' }} />
            <div className="absolute -right-1 -bottom-1 inset-0 glass-card opacity-50" style={{ transform: 'rotate(0.5deg)' }} />

            <div className="glass-card p-8 sm:p-10 relative z-10">
              <div className="flex items-center justify-between mb-8">
                <StampBadge text="TOP SECRET" color="#FF4466" />
                <span className="text-[10px] text-gray-500 tracking-wider">{projects.length} ACTIVE FILES</span>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {projects.map((p) => (
                  <motion.a key={p.title} href={p.link} target="_blank" rel="noopener noreferrer"
                    variants={fadeUp}
                    whileHover={{ y: -8, boxShadow: '0 0 40px rgba(255,68,102,0.1)' }}
                    className="p-6 rounded-xl cursor-hover relative overflow-hidden no-underline block"
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: `linear-gradient(90deg, ${p.statusColor}, transparent)` }} />
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[9px] tracking-[0.3em] px-2 py-1 rounded"
                        style={{ color: p.statusColor, background: `${p.statusColor}15`, border: `1px solid ${p.statusColor}30` }}>{p.status}</span>
                      <motion.div className="w-2.5 h-2.5 rounded-full" style={{ background: p.statusColor, boxShadow: `0 0 8px ${p.statusColor}` }}
                        animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 2, repeat: Infinity }} />
                    </div>
                    <h4 className="text-xl text-white mb-2" style={{ fontFamily: 'var(--font-bangers)' }}>{p.title}</h4>
                    <p className="text-sm text-gray-400 mb-4 leading-relaxed">{p.description}</p>
                    <div className="mb-4 flex flex-wrap gap-2">
                      {p.highlights.map((h) => (
                        <span key={h} className="text-[10px] uppercase tracking-wider px-2 py-1 rounded font-bold" style={{ color: '#68D391', background: 'rgba(104,211,145,0.1)', border: '1px solid rgba(104,211,145,0.2)' }}>
                          🚀 {h}
                        </span>
                      ))}
                    </div>
                    {p.learned && (
                      <div className="mb-5 pl-3 border-l-2 text-xs italic text-gray-400 leading-relaxed" style={{ borderColor: p.statusColor }}>
                        "{p.learned}"
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {p.tech.map(t => <span key={t} className="text-[10px] px-2.5 py-1 rounded-md flex items-center gap-1.5" style={{ background: 'rgba(255,68,102,0.08)', border: '1px solid rgba(255,68,102,0.15)', color: '#FF7799' }}><Code size={10} />{t}</span>)}
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* ===== FILE 003: FIELD EXPERIENCE — LEFT SIDE ===== */}
      <motion.section className="mb-28 relative z-10 section-left" initial="hidden" whileInView="show" viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
        <motion.div variants={fadeLeft}>
          <DossierTab label="FILE 003 — FIELD EXPERIENCE" color="#FFD400" />
          <div className="glass-card p-8 sm:p-10 relative"
            style={{ borderTop: '3px solid #FFD400' }}>
            <div className="flex items-center justify-between mb-6">
              <StampBadge text="ACTIVE DUTY" color="#FFD400" />
              <span className="text-[10px] text-gray-500 tracking-wider">{experience.length} RECORDS</span>
            </div>
            <div className="grid gap-6">
              {experience.map((exp, i) => (
                <motion.div key={i} variants={fadeUp}
                  whileHover={{ x: 6 }}
                  className="p-6 rounded-xl relative overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ background: `linear-gradient(180deg, ${exp.color}, transparent)`, boxShadow: `0 0 8px ${exp.color}40` }} />
                  <div className="pl-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h4 className="text-lg text-white" style={{ fontFamily: 'var(--font-bangers)' }}>{exp.role}</h4>
                      <span className="text-[10px] tracking-[0.2em] px-2 py-0.5 rounded "
                        style={{ color: exp.color, background: `${exp.color}15`, border: `1px solid ${exp.color}30` }}>{exp.duration}</span>
                    </div>
                    <p className="text-sm mb-4" style={{ color: exp.color }}>{exp.company}</p>
                    <div className="space-y-2">
                      {exp.bullets.map((b) => (
                        <div key={b} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: exp.color }} />
                          <span className="text-sm text-gray-300">{b}</span>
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

      {/* ===== FILE 004: LEADERSHIP — RIGHT SIDE ===== */}
      <motion.section className="mb-12 relative z-10 section-right" initial="hidden" whileInView="show" viewport={{ once: true }}
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}>
        <motion.div variants={fadeRight}>
          <div className="flex justify-end">
            <DossierTab label="FILE 004 — LEADERSHIP" color="#68D391" />
          </div>
          <div className="glass-card p-8 sm:p-10 relative"
            style={{ borderTop: '3px solid #68D391' }}>
            <StampBadge text="COMMENDED" color="#68D391" />
            <div className="mt-5 p-6 rounded-xl relative overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ background: 'linear-gradient(180deg, #68D391, transparent)' }} />
              <div className="pl-5">
                <h4 className="text-lg text-white mb-4" style={{ fontFamily: 'var(--font-bangers)' }}>{leadership.title}</h4>
                <div className="space-y-2.5">
                  {leadership.bullets.map((b) => (
                    <div key={b} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#68D391' }} />
                      <span className="text-sm text-gray-300">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.section>
    </div>
  );
}

