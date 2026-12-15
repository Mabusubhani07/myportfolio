import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { profile, projects, type Project } from '../data/portfolio';
import { EASE, Particles, RevealText } from './fx';
import ProjectCard from './ProjectCard';

/**
 * PROJECTS — horizontal showcase that works seamlessly via:
 * - Mouse wheel / trackpad horizontal or vertical scroll over the rail
 * - Native touch swipe
 * - Interactive Previous / Next (‹ / ›) controls
 * - Live crimson progress bar
 */
export default function Originals({ onOpen }: { onOpen: (p: Project) => void }) {
  const rail = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;

    const update = () => {
      const max = Math.max(1, el.scrollWidth - el.clientWidth);
      const p = Math.min(1, Math.max(0, el.scrollLeft / max));
      setProgress(p);
      setCanLeft(el.scrollLeft > 12);
      setCanRight(el.scrollLeft < max - 12);
    };

    // Convert vertical mouse-wheel gestures over the projects rail into smooth horizontal browsing on desktop
    const onWheel = (e: WheelEvent) => {
      if (window.innerWidth < 1024) return;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const atStart = el.scrollLeft <= 1 && e.deltaY < 0;
      const atEnd = el.scrollLeft >= max - 1 && e.deltaY > 0;
      if (atStart || atEnd) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY * 1.15;
    };

    update();
    el.addEventListener('scroll', update, { passive: true });
    el.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      el.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', update);
    };
  }, []);

  const step = (dir: -1 | 1) => {
    const el = rail.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.72, 680), behavior: 'smooth' });
  };

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-14 pt-24 sm:pt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_70%_48%,rgba(229,19,43,0.16),transparent_70%),radial-gradient(45%_55%_at_18%_82%,rgba(90,20,120,0.22),transparent_70%)]"
      />
      <Particles count={30} className="z-0" />

      <div className="relative z-10 flex flex-col">
        {/* Horizontal showcase track */}
        <div
          ref={rail}
          data-lenis-prevent
          className="rail gutter flex snap-x snap-mandatory items-center gap-6 overflow-x-auto py-4 pr-[8vw] sm:gap-8"
        >
          {/* Intro block */}
          <div className="flex w-[84vw] shrink-0 snap-start flex-col justify-center sm:w-[60vw] lg:w-[32vw]">
            <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
              <span className="h-px w-8 bg-crimson-2" /> 03 · Selected Projects
            </p>
            <RevealText as="h2" text="PROJECTS" className="font-display text-[clamp(3.5rem,9vw,8rem)] leading-[0.85] text-bone" />
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-mist">
              Selected engineering builds — MAAB Tech Studio, AxiomMap, StudyVerse, and B-Prism (in progress). Open any project to inspect the full breakdown.
            </p>

            {/* Interactive scroll / step controls */}
            <div className="mt-7 flex items-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={!canLeft}
                aria-label="Scroll projects left"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-ink-2/80 text-xl text-bone backdrop-blur transition hover:border-crimson-2 hover:text-crimson-2 disabled:opacity-30 disabled:hover:border-white/20 disabled:hover:text-bone"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={!canRight}
                aria-label="Scroll projects right"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-crimson-2/60 bg-crimson/15 text-xl text-bone backdrop-blur transition hover:bg-crimson hover:text-white disabled:border-white/20 disabled:bg-ink-2/80 disabled:opacity-30"
              >
                ›
              </button>
              <span className="ml-1 text-[11px] font-semibold tracking-[0.22em] text-smoke">SCROLL OR CLICK →</span>
            </div>
          </div>

          {/* Project cards */}
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={() => onOpen(p)} />
          ))}

          {/* GitHub Outro */}
          {profile.links.github && (
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="link"
              className="group flex aspect-[4/5] w-[70vw] shrink-0 snap-start flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-white/15 px-6 text-center transition hover:border-crimson-2/60 sm:w-[44vw] lg:aspect-auto lg:h-[66vh] lg:w-[24vw]"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 text-2xl text-bone transition group-hover:scale-110 group-hover:border-crimson-2 group-hover:text-crimson-2">
                ↗
              </span>
              <span className="font-display text-3xl tracking-wide text-bone">More on GitHub</span>
              <span className="text-xs text-mist">github.com/Mabusubhani07</span>
            </a>
          )}
        </div>

        {/* Bottom live progress bar + quick step buttons */}
        <div className="gutter mt-6 flex items-center gap-4">
          <span className="text-[10px] font-bold tracking-[0.3em] text-smoke">PROJECTS</span>
          <div className="h-[2px] flex-1 overflow-hidden rounded bg-white/10">
            <motion.div
              className="h-full origin-left bg-crimson"
              animate={{ scaleX: Math.max(0.08, progress) }}
              transition={{ duration: 0.25, ease: EASE }}
            />
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={!canLeft}
              aria-label="Previous project"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-sm text-mist transition hover:border-bone hover:text-bone disabled:opacity-25"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={!canRight}
              aria-label="Next project"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-sm text-mist transition hover:border-bone hover:text-bone disabled:opacity-25"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
