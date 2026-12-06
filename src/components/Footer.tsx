import { SITE_META } from '../data/siteContent';

const FOOTER_LINKS = [
  { label: 'Overview', href: '#hero' },
  { label: 'Meet The Five', href: '#meet-the-five' },
  { label: 'Portfolios', href: '#portfolios' },
  { label: 'Beyond Screen', href: '#beyond-screen' },
  { label: 'Cloud • IoT • AI', href: '#tech-in-life' },
  { label: 'Digital Footprint', href: '#footprint' },
  { label: 'Our Future', href: '#future' },
];

export function Footer() {
  return (
    <footer className="bg-[#050507] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/[0.08] pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-display text-2xl font-extrabold tracking-tight text-white">
              {SITE_META.brandName}
            </div>
            <div className="mt-1 font-mono text-xs tracking-[0.2em] text-[#C4F82A] uppercase">
              {SITE_META.projectTitle}
            </div>
            <p className="mt-4 text-sm text-slate-300">
              {SITE_META.academicInfo.teamLabel}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs tracking-[0.18em] text-slate-400 uppercase">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-[#38BDF8]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs tracking-[0.18em] text-slate-400 uppercase">
              Academic Project Info
            </h3>
            <div className="mt-4 space-y-2 text-xs leading-relaxed text-slate-400">
              <p>{SITE_META.academicInfo.course}</p>
              <p>{SITE_META.academicInfo.institution}</p>
              <p>{SITE_META.academicInfo.semester}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 font-mono text-[11px] text-slate-500 sm:flex-row">
          <span>{SITE_META.brandName} — {SITE_META.tagline}</span>
          <span>ZEAL COLLEGE OF ENGINEERING AND RESEARCH, PUNE • ECE DIVISION A</span>
        </div>
      </div>
    </footer>
  );
}
