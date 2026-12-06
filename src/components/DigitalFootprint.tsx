import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FOOTPRINT_CHAIN } from '../data/siteContent';

export function DigitalFootprint() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeNode = FOOTPRINT_CHAIN[activeIndex];

  return (
    <section id="footprint" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#38BDF8] uppercase">
              SECTION 07 // CONNECTED ECOSYSTEM
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              OUR DIGITAL FOOTPRINT
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Select any node in the chain to trace how human personality evolves through skills,
            projects, and everyday technology into the future we build.
          </p>
        </div>

        {/* Interactive animated chain */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {FOOTPRINT_CHAIN.map((node, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                    isActive
                      ? 'border-[#C4F82A] bg-[#C4F82A]/10'
                      : 'border-white/10 bg-[#050507] hover:border-[#38BDF8]/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[11px] font-bold ${
                        isActive ? 'text-[#C4F82A]' : 'text-slate-500'
                      }`}
                    >
                      {node.step}
                    </span>
                    {idx < FOOTPRINT_CHAIN.length - 1 && (
                      <ArrowRight className="hidden h-3.5 w-3.5 text-slate-600 lg:block" />
                    )}
                  </div>
                  <div className="mt-4 font-display text-sm font-bold tracking-wide text-white">
                    {node.label}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active node detail panel */}
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#050507] p-6 sm:flex-row sm:items-center"
          >
            <div>
              <div className="font-mono text-xs tracking-widest text-[#C4F82A] uppercase">
                NODE {activeNode.step} // {activeNode.label}
              </div>
              <p className="mt-2 max-w-2xl text-base text-slate-200">{activeNode.detail}</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % FOOTPRINT_CHAIN.length)
                }
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-5 py-2.5 font-mono text-xs text-[#38BDF8] uppercase transition-colors hover:bg-[#38BDF8] hover:text-[#050507]"
              >
                Next Node
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
