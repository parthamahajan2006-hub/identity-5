import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SITE_META } from '../data/siteContent';

interface CinematicIntroProps {
  onEnter: () => void;
}

export function CinematicIntro({ onEnter }: CinematicIntroProps) {
  return (
    <motion.section
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#050507] px-6 text-center"
      aria-label="Cinematic Introduction"
    >
      {/* Ambient orbital geometry */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="editorial-grid-bg absolute inset-0 opacity-60" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#38BDF8]" />
          <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#C4F82A]" />
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#2563EB]/20"
        />
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563EB]/10 blur-[120px]" />
      </div>

      {/* Foreground editorial content */}
      <div className="relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-xs tracking-[0.22em] text-[#38BDF8] uppercase"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#C4F82A]" />
          {SITE_META.projectTitle}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl font-extrabold tracking-tight text-white sm:text-7xl md:text-8xl"
        >
          {SITE_META.brandName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-5 font-mono text-xs tracking-[0.26em] text-slate-300 uppercase sm:text-sm"
        >
          {SITE_META.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-3 text-base text-slate-300 sm:text-lg"
        >
          {SITE_META.subTagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            type="button"
            onClick={onEnter}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#C4F82A] px-8 py-4 font-mono text-xs font-semibold tracking-[0.18em] text-[#050507] uppercase transition-all hover:bg-white hover:shadow-[0_0_30px_rgba(196,248,42,0.3)] focus:outline-none focus:ring-2 focus:ring-[#C4F82A] focus:ring-offset-2 focus:ring-offset-[#050507]"
          >
            ENTER THE EXPERIENCE
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 text-center font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">
        FIVE STUDENTS • CLOUD • IOT • AI
      </div>
    </motion.section>
  );
}
