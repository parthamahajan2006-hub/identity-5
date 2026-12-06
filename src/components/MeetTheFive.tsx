import { motion } from 'framer-motion';
import { ArrowUpRight, UserCheck } from 'lucide-react';
import { STUDENTS, type StudentProfile } from '../data/siteContent';

interface MeetTheFiveProps {
  onSelectStudent: (student: StudentProfile) => void;
}

export function MeetTheFive({ onSelectStudent }: MeetTheFiveProps) {
  return (
    <section id="meet-the-five" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#38BDF8] uppercase">
              SECTION 03 // COLLECTIVE PROFILES
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              MEET THE FIVE
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Five distinct human perspectives behind one connected digital presence. Select any
            member to open their full interactive profile, skills, hobbies, and projects.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {STUDENTS.map((student, idx) => (
            <motion.article
              key={student.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              {/* Portrait placeholder */}
              <div className="relative aspect-[4/5] overflow-hidden border-b border-white/[0.08] bg-[#050507]">
                <img
                  src={student.avatar}
                  alt={`${student.name} portrait placeholder`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#050507]/80 px-2.5 py-1 font-mono text-[10px] tracking-wider text-white backdrop-blur-md">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: student.accentHex }}
                  />
                  {student.code}
                </div>
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug text-white">
                    {student.name}
                  </h3>
                  <p
                    className="mt-1 font-mono text-[11px] leading-snug"
                    style={{ color: student.accentHex }}
                  >
                    {student.role}
                  </p>
                  <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-slate-400">
                    {student.shortIntro}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/[0.06] pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectStudent(student)}
                    className="inline-flex w-full cursor-pointer items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-mono text-[11px] font-medium tracking-wider text-slate-200 uppercase transition-all hover:border-[#C4F82A] hover:bg-[#C4F82A] hover:text-[#050507]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <UserCheck className="h-3.5 w-3.5" />
                      Open Profile
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
