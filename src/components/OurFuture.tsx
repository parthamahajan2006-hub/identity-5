import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { SITE_META, STUDENTS, type StudentProfile } from '../data/siteContent';

interface OurFutureProps {
  onSelectStudent: (student: StudentProfile) => void;
}

export function OurFuture({ onSelectStudent }: OurFutureProps) {
  return (
    <section id="future" className="relative overflow-hidden border-b border-white/[0.08] py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[620px] -translate-x-1/2 rounded-full bg-[#2563EB]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-mono text-xs tracking-[0.22em] text-[#C4F82A] uppercase">
            SECTION 08 // VISION & AMBITIONS
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl"
          >
            {SITE_META.futureHeading}
          </motion.h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STUDENTS.map((student, idx) => (
            <motion.button
              key={student.id}
              type="button"
              onClick={() => onSelectStudent(student)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="glass-panel glass-panel-hover flex cursor-pointer flex-col justify-between rounded-2xl p-5 text-left"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-xs font-bold"
                    style={{ color: student.accentHex }}
                  >
                    {student.code}
                  </span>
                  <Compass className="h-4 w-4 text-slate-500" />
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-white">
                  {student.name}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-slate-300">
                  “{student.ambition}”
                </p>
              </div>
              <span className="mt-5 font-mono text-[10px] tracking-wider text-[#38BDF8] uppercase">
                View Profile →
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
