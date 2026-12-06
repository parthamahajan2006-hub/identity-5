import { useState } from 'react';
import { Menu, X, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_META } from '../data/siteContent';

const NAV_LINKS = [
  { label: 'Overview', href: '#hero' },
  { label: 'The Five', href: '#meet-the-five' },
  { label: 'Portfolios', href: '#portfolios' },
  { label: 'Beyond Screen', href: '#beyond-screen' },
  { label: 'Tech & Life', href: '#tech-in-life' },
  { label: 'Footprint', href: '#footprint' },
  { label: 'Future', href: '#future' },
];

interface NavbarProps {
  onReplayIntro: () => void;
}

export function Navbar({ onReplayIntro }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#050507]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="flex items-center gap-3 text-white transition-opacity hover:opacity-85"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-sm border border-[#38BDF8]/50 bg-[#2563EB]/20 font-mono text-xs font-bold text-[#C4F82A]">
            5.0
          </span>
          <span className="font-display text-sm font-bold tracking-wider sm:text-base">
            {SITE_META.brandName}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs tracking-[0.12em] text-slate-400 uppercase transition-colors hover:text-[#C4F82A]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-slate-300 uppercase transition-colors hover:border-[#38BDF8] hover:text-white"
            title="Replay Cinematic Intro"
          >
            <RotateCcw className="h-3 w-3" />
            Intro
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/15 p-2 text-slate-200 lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            aria-label="Mobile Navigation"
            className="overflow-hidden border-t border-white/[0.08] bg-[#0B0C10] lg:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 font-mono text-xs tracking-[0.14em] text-slate-300 uppercase transition-colors hover:bg-white/[0.05] hover:text-[#C4F82A]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onReplayIntro();
                }}
                className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border border-white/15 px-3 py-2.5 font-mono text-xs tracking-wider text-slate-300 uppercase"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay Intro
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
