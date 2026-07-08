import { motion } from 'framer-motion';

export default function WebStrands() {
  const strands = [
    { d: 'M0 200 Q200 100 400 250 Q600 400 800 200 Q1000 50 1200 300', delay: 0 },
    { d: 'M-50 400 Q150 300 350 450 Q550 600 750 350 Q950 200 1250 500', delay: 0.5 },
    { d: 'M0 600 Q250 500 500 650 Q750 750 1000 550 Q1150 400 1300 700', delay: 1 },
  ];

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden"
      style={{ zIndex: 1 }}
      preserveAspectRatio="none"
      viewBox="0 0 1200 800"
    >
      {strands.map((strand, i) => (
        <motion.path
          key={i}
          d={strand.d}
          stroke="rgba(225, 29, 46, 0.08)"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 3, delay: strand.delay, ease: 'easeInOut' },
            opacity: { duration: 0.5, delay: strand.delay },
          }}
        />
      ))}
    </svg>
  );
}
