import type { MouseEvent, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { pages, profile, type PageId } from '../data/portfolio';
import { EASE, Magnetic, Particles, RevealText } from './fx';
import { ExperienceMark } from './Poster';

/** Atmospheric crimson & purple opening banner for standalone pages. */
export function PageBanner({
  kicker,
  title,
  subtitle,
  children,
}: {
  kicker: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-36">
      {/* Original black, crimson & purple atmospheric lighting */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-8%] top-[-18%] h-[62vh] w-[68vw] rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.3),rgba(229,19,43,0.06)_55%,transparent)] blur-2xl lg:w-[50vw]" />
        <div className="absolute bottom-[-24%] left-[-10%] h-[58vh] w-[58vw] rounded-full bg-[radial-gradient(closest-side,rgba(90,20,120,0.28),transparent)] blur-2xl" />
      </div>
      <Particles count={28} className="z-[1]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        <span className="light-streak left-[28%] top-[34%] w-[48vw]" style={{ animationDelay: '0.9s' }} />
        <span className="light-streak left-[46%] top-[72%] w-[34vw]" style={{ animationDelay: '3.4s' }} />
      </div>

      <div className="gutter relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.34em] text-crimson-2"
        >
          <span className="h-px w-8 bg-crimson-2" />
          {kicker}
        </motion.div>
        <RevealText
          as="h2"
          text={title}
          className="font-display text-[clamp(3rem,8vw,6.8rem)] leading-[0.88] tracking-wide text-bone"
        />
        <motion.p
          className="mt-4 max-w-2xl text-[15px] leading-relaxed text-mist sm:text-base"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
        >
          {subtitle}
        </motion.p>
        {children && (
          <motion.div
            className="mt-6"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          >
            {children}
          </motion.div>
        )}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}

/** Cinematic footer with Next Chapter handoff & 6-page links (used on pages 1–5). */
export function PageFooter({
  currentPage,
  onNavigate,
  onReplay,
}: {
  currentPage: PageId;
  onNavigate: (id: PageId) => void;
  onReplay: () => void;
}) {
  const idx = pages.findIndex((p) => p.id === currentPage);
  const nextPage = pages[(idx + 1) % pages.length];

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, id: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 py-14 sm:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(229,19,43,0.12),transparent_70%),radial-gradient(45%_70%_at_15%_100%,rgba(90,20,120,0.14),transparent_70%)]"
      />
      <div className="gutter relative z-10 flex flex-col gap-10">
        {/* Next Chapter CTA */}
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-ink-2/90 p-6 ring-1 ring-white/10 sm:p-8">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-crimson-2">Next · {nextPage.episodeCode}</p>
            <p className="mt-1 font-display text-3xl tracking-wide text-bone sm:text-5xl">{nextPage.title}</p>
            <p className="mt-1 max-w-xl text-sm text-mist">{nextPage.description}</p>
          </div>
          <Magnetic>
            <a
              href={nextPage.path}
              onClick={(e) => handleLink(e, nextPage.id)}
              data-cursor="play"
              className="flex min-h-12 items-center gap-3 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.14em] text-white shadow-[0_0_40px_rgba(229,19,43,0.4)] transition hover:bg-crimson-2"
            >
              NEXT PAGE <span>→</span>
            </a>
          </Magnetic>
        </div>

        {/* Quick 6-page index & brand footer */}
        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <div>
            <div className="mb-2 text-base">
              <ExperienceMark />
            </div>
            <p className="text-xs text-smoke">
              © {new Date().getFullYear()} {profile.brandPrimary} — {profile.brandTag} · {profile.degree}, {profile.institution}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-mist">
            {pages.map((p) => (
              <a
                key={p.id}
                href={p.path}
                onClick={(e) => handleLink(e, p.id)}
                className={`transition ${p.id === currentPage ? 'text-crimson-2' : 'hover:text-bone'}`}
              >
                {p.shortNav}
              </a>
            ))}
            <button type="button" onClick={onReplay} className="text-[11px] font-semibold tracking-[0.18em] text-smoke transition hover:text-bone">
              REPLAY INTRO
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
