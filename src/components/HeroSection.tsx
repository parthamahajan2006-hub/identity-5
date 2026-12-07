import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Layers, Sparkles } from 'lucide-react';
import { SITE_META, STUDENTS, type StudentProfile } from '../data/siteContent';

interface HeroSectionProps {
  onSelectStudent: (student: StudentProfile) => void;
}

export function HeroSection({ onSelectStudent }: HeroSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 18;
    setPointerOffset({ x, y });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-b border-white/[0.08] py-20 sm:py-28 lg:py-32"
    >
      <div className="editorial-grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-[#2563EB]/15 blur-[130px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[340px] w-[340px] rounded-full bg-[#C4F82A]/[0.07] blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left editorial column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.2em] text-[#C4F82A] uppercase"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {SITE_META.projectTitle} • GROUP EXHIBITION
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl xl:text-7xl"
          >
            {SITE_META.heroHeading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl"
          >
            {SITE_META.heroSubheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#meet-the-six"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#2563EB] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.16em] text-white uppercase transition-all hover:bg-[#38BDF8] hover:text-[#050507]"
            >
              Meet The Six
              <Layers className="h-4 w-4" />
            </a>
            <a
              href="#tech-in-life"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.02] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.16em] text-slate-200 uppercase transition-colors hover:border-[#C4F82A] hover:text-[#C4F82A]"
            >
              Explore Cloud • IoT • AI
            </a>
          </motion.div>

          {/* Scroll indicator */}
          <div className="mt-14 flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-[#38BDF8]"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
            Scroll to explore the digital universe
          </div>
        </div>

        {/* Right abstract 5-member interactive constellation */}
        <div className="lg:col-span-5">
          <motion.div
            animate={{ x: pointerOffset.x * 0.5, y: pointerOffset.y * 0.5 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="glass-panel relative mx-auto aspect-square max-w-[440px] overflow-hidden rounded-2xl p-6"
          >
            <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase">
              <span>COLLECTIVE NODE MAP</span>
              <span className="text-[#C4F82A]">{STUDENTS.length} IDENTITIES ONLINE</span>
            </div>

            {/* Abstract Orbital SVG + 6 interactive nodes */}
            <div className="relative mt-4 flex h-[calc(100%-2.5rem)] items-center justify-center">
              <svg
                viewBox="0 0 360 360"
                className="h-full w-full"
                role="img"
                aria-label="Six-member identity network visualization"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="132"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="180"
                  cy="180"
                  r="72"
                  fill="none"
                  stroke="rgba(56,189,248,0.22)"
                />
                {STUDENTS.map((student, idx) => {
                  const angle = ((idx * (360 / STUDENTS.length) - 90) * Math.PI) / 180;
                  const x = 180 + Math.cos(angle) * 124;
                  const y = 180 + Math.sin(angle) * 124;
                  return (
                    <line
                      key={student.id}
                      x1="180"
                      y1="180"
                      x2={x}
                      y2={y}
                      stroke={
                        hoveredId === student.id
                          ? student.accentHex
                          : 'rgba(255,255,255,0.14)'
                      }
                      strokeWidth={hoveredId === student.id ? 2 : 1}
                    />
                  );
                })}
              </svg>

              {/* Center core */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#38BDF8]/40 bg-[#050507]/90 text-center shadow-[0_0_40px_rgba(37,99,235,0.25)]">
                <span className="font-display text-lg font-bold text-white">6.0</span>
                <span className="font-mono text-[9px] tracking-[0.16em] text-slate-400 uppercase">
                  CORE
                </span>
              </div>

              {/* 6 clickable member nodes */}
              {STUDENTS.map((student, idx) => {
                const angle = ((idx * (360 / STUDENTS.length) - 90) * Math.PI) / 180;
                const leftPct = 50 + Math.cos(angle) * 34;
                const topPct = 50 + Math.sin(angle) * 34;
                const isHovered = hoveredId === student.id;

                return (
                  <button
                    key={student.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(student.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => onSelectStudent(student)}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      borderColor: isHovered ? student.accentHex : 'rgba(255,255,255,0.18)',
                    }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer whitespace-nowrap rounded-xl border bg-[#0B0C10]/95 px-3 py-2 text-left transition-all hover:scale-105"
                    aria-label={`Open profile for ${student.name}`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: student.accentHex }}
                      />
                      <span className="font-mono text-[10px] font-semibold tracking-wider text-white">
                        {student.code}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
