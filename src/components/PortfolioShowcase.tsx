import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FolderGit2, X } from 'lucide-react';
import { STUDENTS, type StudentProject } from '../data/siteContent';

interface EnrichedProject extends StudentProject {
  ownerName: string;
  ownerCode: string;
  accentHex: string;
}

const ALL_PROJECTS: EnrichedProject[] = STUDENTS.flatMap((student) =>
  student.projects.map((project) => ({
    ...project,
    ownerName: student.name,
    ownerCode: student.code,
    accentHex: student.accentHex,
  }))
);

const CATEGORIES = ['All', 'Academic', 'Technical', 'Creative'] as const;

export function PortfolioShowcase() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<EnrichedProject | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolios" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#C4F82A] uppercase">
              SECTION 04 // COLLECTIVE WORK
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              OUR DIGITAL PORTFOLIOS
            </h2>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`cursor-pointer rounded-full px-4 py-2 font-mono text-xs tracking-wider uppercase transition-all ${
                    active
                      ? 'bg-[#C4F82A] font-semibold text-[#050507]'
                      : 'border border-white/15 bg-white/[0.02] text-slate-300 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.08] bg-[#050507]">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-[#050507]/85 px-2.5 py-1 font-mono text-[10px] tracking-wider text-white uppercase">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-[#38BDF8]/40 bg-[#050507]/85 px-2.5 py-1 font-mono text-[10px] text-[#38BDF8]">
                    {project.status}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="font-mono text-[11px] tracking-wider text-slate-400">
                    {project.ownerCode} • {project.ownerName}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex w-full cursor-pointer items-center justify-between rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2.5 font-mono text-xs tracking-wider text-white uppercase transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FolderGit2 className="h-4 w-4" />
                      Project Details
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B0C10]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
                <span className="font-mono text-xs tracking-wider text-[#38BDF8] uppercase">
                  {selectedProject.ownerCode} // {selectedProject.category} PROJECT
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="cursor-pointer rounded-lg border border-white/15 p-1.5 text-slate-300 hover:text-white"
                  aria-label="Close project details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="mb-5 aspect-[16/9] w-full rounded-xl border border-white/10 object-cover"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                  <span className="rounded-full border border-[#C4F82A]/40 bg-[#C4F82A]/10 px-3 py-1 font-mono text-[11px] text-[#C4F82A]">
                    {selectedProject.status}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {selectedProject.description}
                </p>

                <div className="mt-5">
                  <h4 className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                    Key Highlights & Learning Outcomes
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
                    {selectedProject.highlights.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
