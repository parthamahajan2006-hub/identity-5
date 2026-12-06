import { motion } from 'framer-motion';
import { LIFESTYLE_ITEMS } from '../data/siteContent';

export function LifeBeyondScreen() {
  return (
    <section id="beyond-screen" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#38BDF8] uppercase">
              SECTION 05 // THE HUMAN SIDE
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              LIFE BEYOND THE SCREEN
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Technology amplifies who we are, but our creativity is rooted in the offline world—
            photography, music, sports, gaming, reading, and everyday curiosity.
          </p>
        </div>

        {/* Editorial asymmetrical grid (balanced 12-column composition, zero orphan gaps) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {LIFESTYLE_ITEMS.map((item, idx) => {
            const spanClasses = [
              'md:col-span-5 md:row-span-2', // 01 Photography (tall left)
              'md:col-span-7', // 02 Music (wide top right)
              'md:col-span-4', // 03 Sports (mid right-1)
              'md:col-span-3', // 04 Gaming (mid right-2)
              'md:col-span-6', // 05 Reading (bottom left)
              'md:col-span-6', // 06 Creativity (bottom right)
            ][idx] ?? 'md:col-span-6';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0C10] ${spanClasses}`}
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    idx === 0 ? 'h-full min-h-[340px]' : 'min-h-[250px] sm:min-h-[270px]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={`${item.category} — ${item.title}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/55 to-transparent" />

                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-[#050507]/80 px-3 py-1 font-mono text-[10px] tracking-wider text-[#C4F82A] uppercase backdrop-blur-md">
                      {item.category}
                    </span>
                    <span className="rounded-full border border-white/10 bg-[#050507]/80 px-2.5 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-md">
                      {item.memberCode}
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                    <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
