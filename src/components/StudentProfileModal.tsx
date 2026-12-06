import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight, Compass, Cpu, ExternalLink, Heart, Sparkles, X } from 'lucide-react';
import { STUDENTS, type StudentProfile } from '../data/siteContent';

interface StudentProfileModalProps {
  student: StudentProfile | null;
  onClose: () => void;
  onSelectStudent: (student: StudentProfile) => void;
}

export function StudentProfileModal({
  student,
  onClose,
  onSelectStudent,
}: StudentProfileModalProps) {
  useEffect(() => {
    if (!student) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [student, onClose]);

  if (!student) return null;

  const currentIndex = STUDENTS.findIndex((s) => s.id === student.id);
  const prevStudent = STUDENTS[(currentIndex - 1 + STUDENTS.length) % STUDENTS.length];
  const nextStudent = STUDENTS[(currentIndex + 1) % STUDENTS.length];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="student-modal-title"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0B0C10] shadow-2xl"
        >
          {/* Top sticky bar */}
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#0B0C10]/95 px-6 py-4 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: student.accentHex }}
              />
              <span className="font-mono text-xs tracking-[0.2em] text-slate-300 uppercase">
                {student.code} // INDIVIDUAL PROFILE
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectStudent(prevStudent)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 font-mono text-[11px] text-slate-300 hover:border-white/30 hover:text-white"
                aria-label="Previous member"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                type="button"
                onClick={() => onSelectStudent(nextStudent)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 font-mono text-[11px] text-slate-300 hover:border-white/30 hover:text-white"
                aria-label="Next member"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="ml-2 inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/15 p-1.5 text-slate-300 hover:border-[#C4F82A] hover:text-[#C4F82A]"
                aria-label="Close profile"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-12">
            {/* Left column: Photo + Ambition */}
            <div className="space-y-5 md:col-span-5">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#050507]">
                <img
                  src={student.avatar}
                  alt={`${student.name} portrait`}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#C4F82A] uppercase">
                  <Compass className="h-3.5 w-3.5" />
                  Personal Ambition
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{student.ambition}</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="font-mono text-[11px] tracking-wider text-[#38BDF8] uppercase">
                  Everyday Digital Habit
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {student.digitalHabit}
                </p>
              </div>
            </div>

            {/* Right column: Details */}
            <div className="space-y-6 md:col-span-7">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2
                      id="student-modal-title"
                      className="font-display text-2xl font-bold text-white sm:text-3xl"
                    >
                      {student.name}
                    </h2>
                    <p className="mt-1 font-mono text-xs" style={{ color: student.accentHex }}>
                      {student.role}
                    </p>
                  </div>
                  {student.linkedinUrl && (
                    <a
                      href={student.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3.5 py-1.5 font-mono text-[11px] text-[#38BDF8] transition-colors hover:bg-[#38BDF8] hover:text-[#050507]"
                    >
                      LinkedIn
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">{student.shortIntro}</p>
              </div>

              {/* Skills */}
              <div>
                <h3 className="mb-2.5 flex items-center gap-2 font-mono text-xs tracking-wider text-slate-400 uppercase">
                  <Cpu className="h-3.5 w-3.5 text-[#38BDF8]" />
                  Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {student.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interests & Hobbies */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <h3 className="mb-2 flex items-center gap-2 font-mono text-xs tracking-wider text-slate-400 uppercase">
                    <Sparkles className="h-3.5 w-3.5 text-[#C4F82A]" />
                    Interests
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {student.interests.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <h3 className="mb-2 flex items-center gap-2 font-mono text-xs tracking-wider text-slate-400 uppercase">
                    <Heart className="h-3.5 w-3.5 text-rose-400" />
                    Hobbies
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {student.hobbies.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h3 className="mb-2.5 flex items-center gap-2 font-mono text-xs tracking-wider text-slate-400 uppercase">
                  <Award className="h-3.5 w-3.5 text-[#C4F82A]" />
                  Milestones & Achievements
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {student.achievements.map((ach) => (
                    <li key={ach} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                      {ach}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Individual Portfolio Projects */}
              <div>
                <h3 className="mb-3 font-mono text-xs tracking-wider text-slate-400 uppercase">
                  Individual Portfolio / Projects
                </h3>
                <div className="space-y-3">
                  {student.projects.map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-xl border border-white/10 bg-[#050507] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-white">
                          {proj.title}
                        </h4>
                        <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#38BDF8]">
                          {proj.status}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        {proj.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {proj.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
