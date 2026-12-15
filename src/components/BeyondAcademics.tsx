import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  beyondAcademics,
  beyondCategories,
  type BeyondCategory,
  type BeyondItem,
  type PageId,
} from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE, Magnetic, Tilt } from './fx';
import { PageBanner } from './PageChrome';
import { PosterBackdrop } from './Poster';

export default function BeyondAcademics({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  const [filter, setFilter] = useState<BeyondCategory>('all');
  const [selected, setSelected] = useState<BeyondItem | null>(null);

  const visible = filter === 'all' ? beyondAcademics : beyondAcademics.filter((item) => item.category === filter);
  const featuredInitiative = beyondAcademics.find((item) => item.featured);
  const showSpotlight = Boolean(featuredInitiative && (filter === 'all' || filter === 'initiative-work'));
  const gridItems = showSpotlight ? visible.filter((item) => !item.featured) : visible;

  return (
    <>
      <PageBanner
        kicker="04 · Beyond The Classroom"
        title="Beyond Academics"
        subtitle="Agri-Tech initiative (MCA · NSWS), independent freelancing, Google Gemini campus ambassadorship, VSO membership, Kindle editions & Medium articles, mutual fund investing, and trading interests."
      >
        <div className="rail -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pt-2" role="tablist" aria-label="Beyond Academics categories">
          {beyondCategories.map((c) => {
            const active = filter === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(c.id)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                  active ? 'text-ink' : 'border border-white/10 text-mist hover:border-white/30 hover:text-bone'
                }`}
              >
                {active && <motion.span layoutId="beyond-pill" className="absolute inset-0 rounded-full bg-bone" transition={{ duration: 0.45, ease: EASE }} />}
                <span className="relative">{c.label}</span>
              </button>
            );
          })}
        </div>
      </PageBanner>

      {/* Featured Entrepreneurial Initiative Spotlight when viewing All or Initiative & Freelancing */}
      {showSpotlight && featuredInitiative && (
        <section className="relative pb-6 pt-10 sm:pt-12">
          <div className="gutter">
            <motion.div
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <Tilt max={3.5} className="group rounded-2xl">
                <article className="relative overflow-hidden rounded-2xl ring-1 ring-white/15 transition duration-500 group-hover:ring-crimson-2/60">
                  {featuredInitiative.imageUrl ? (
                    <div className="absolute inset-0 overflow-hidden bg-ink">
                      <img
                        src={featuredInitiative.imageUrl}
                        alt={featuredInitiative.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center opacity-55 transition-transform duration-[1.4s] ease-[var(--ease-cine)] group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-[linear-gradient(105deg,rgba(7,7,10,0.92)_0%,rgba(7,7,10,0.72)_48%,rgba(7,7,10,0.82)_100%)]"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 opacity-45"
                        style={{
                          background: `radial-gradient(70% 80% at 85% 15%, ${featuredInitiative.palette.via}88 0%, transparent 65%)`,
                        }}
                      />
                      <span className="pointer-events-none absolute -bottom-10 right-4 select-none font-display text-[13rem] leading-none text-white/[0.06] sm:text-[18rem]">
                        01
                      </span>
                    </div>
                  ) : (
                    <PosterBackdrop palette={featuredInitiative.palette}>
                      <span className="pointer-events-none absolute -bottom-10 right-4 select-none font-display text-[13rem] leading-none text-white/[0.06] sm:text-[18rem]">
                        01
                      </span>
                    </PosterBackdrop>
                  )}
                  <div className="relative z-10 grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
                    <div>
                      <div className="mb-3 flex flex-wrap items-center gap-3">
                        <span className="rounded bg-crimson px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.26em] text-white">
                          Featured Initiative
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-mist">{featuredInitiative.roleOrStatus}</span>
                      </div>
                      <h3 className="font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.88] tracking-wide text-bone">
                        {featuredInitiative.title}
                      </h3>
                      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-bone/85 sm:text-base">{featuredInitiative.summary}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {featuredInitiative.tags.map((t) => (
                          <span key={t} className="rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-bone/90 backdrop-blur">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-4 rounded-xl border border-white/10 bg-black/45 p-5 backdrop-blur-md">
                      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">Initiative Notes</p>
                      <ul className="space-y-2.5">
                        {featuredInitiative.highlights.map((h) => (
                          <li key={h} className="flex gap-2.5 text-xs leading-relaxed text-bone/80 sm:text-[13px]">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson-2" />
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2.5 pt-2">
                        <Magnetic>
                          <button
                            type="button"
                            data-cursor="view"
                            onClick={() => setSelected(featuredInitiative)}
                            className="flex min-h-11 items-center gap-2 rounded-md bg-bone px-5 text-xs font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-white"
                          >
                            View Details →
                          </button>
                        </Magnetic>
                        <button
                          type="button"
                          onClick={() => onNavigate('connect')}
                          className="glass flex min-h-11 items-center gap-2 rounded-md px-4 text-xs font-semibold uppercase tracking-[0.14em] text-bone transition hover:bg-white/15"
                        >
                          Collaborate →
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </Tilt>
            </motion.div>
          </div>
        </section>
      )}

      {/* Beyond Academics Bento Grid */}
      <section className="relative py-10 sm:py-16">
        <div className="gutter">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              className={`grid gap-5 md:grid-cols-2 ${gridItems.length === 5 ? 'xl:grid-cols-6' : 'xl:grid-cols-3'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              {gridItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  className={gridItems.length === 5 ? (i < 3 ? 'xl:col-span-2' : 'xl:col-span-3') : undefined}
                  initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-4% 0px' }}
                  transition={{ duration: 0.65, delay: i * 0.06, ease: EASE }}
                >
                  <Tilt max={6} className="group h-full rounded-2xl">
                    <div
                      role="button"
                      tabIndex={0}
                      data-cursor="view"
                      onClick={() => setSelected(item)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelected(item);
                        }
                      }}
                      className="focus-ring flex h-full flex-col overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/10 transition duration-500 group-hover:ring-crimson-2/60"
                    >
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-cine)] group-hover:scale-110">
                          {item.imageUrl ? (
                            <div className="absolute inset-0 bg-ink">
                              <img
                                src={item.imageUrl}
                                alt={item.title}
                                loading="lazy"
                                className="h-full w-full object-cover object-center"
                              />
                              <div
                                aria-hidden
                                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,10,0.38)_0%,rgba(7,7,10,0.2)_38%,rgba(7,7,10,0.82)_76%,rgba(7,7,10,0.96)_100%)]"
                              />
                              <div
                                aria-hidden
                                className="absolute inset-0 opacity-35"
                                style={{
                                  background: `radial-gradient(85% 60% at 85% 10%, ${item.palette.via}66 0%, transparent 65%)`,
                                }}
                              />
                              <span className="pointer-events-none absolute -bottom-7 right-3 select-none font-display text-[8.5rem] leading-none text-white/[0.08]">
                                {item.number}
                              </span>
                            </div>
                          ) : (
                            <PosterBackdrop palette={item.palette}>
                              <span className="pointer-events-none absolute -bottom-7 right-3 select-none font-display text-[8.5rem] leading-none text-white/[0.08]">
                                {item.number}
                              </span>
                            </PosterBackdrop>
                          )}
                        </div>
                        <div className="absolute left-4 top-4 flex items-center gap-2">
                          <span className="rounded bg-black/50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.22em] text-bone backdrop-blur">
                            {item.categoryLabel}
                          </span>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 [transform:translateZ(26px)]">
                          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-crimson-2">{item.kicker}</p>
                          <h3 className="mt-1 font-display text-3xl leading-[0.92] tracking-wide text-bone sm:text-4xl">{item.title}</h3>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mist">{item.roleOrStatus}</p>
                        <p className="mt-3 text-sm leading-relaxed text-bone/80">{item.summary}</p>
                        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
                          <div className="flex flex-wrap gap-1.5">
                            {item.tags.slice(0, 3).map((t) => (
                              <span key={t} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] text-mist">
                                {t}
                              </span>
                            ))}
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            {item.link && (
                              <a
                                href={item.link}
                                target="_blank"
                                rel="noreferrer"
                                data-cursor="link"
                                onClick={(e) => e.stopPropagation()}
                                className="rounded-full border border-crimson-2/50 bg-crimson/15 px-3 py-1 text-[11px] font-semibold text-bone transition hover:border-crimson-2 hover:bg-crimson hover:text-white"
                              >
                                {item.linkLabel ?? 'Open'} ↗
                              </a>
                            )}
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-[10px] text-bone transition group-hover:border-bone group-hover:bg-bone group-hover:text-ink">
                              →
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Tilt>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <AnimatePresence>
        {selected && <BeyondModal item={selected} onClose={() => setSelected(null)} onConnect={() => { setSelected(null); onNavigate('connect'); }} />}
      </AnimatePresence>
    </>
  );
}

function BeyondModal({
  item,
  onClose,
  onConnect,
}: {
  item: BeyondItem;
  onClose: () => void;
  onConnect: () => void;
}) {
  useScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[140] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={item.title}>
      <motion.div className="absolute inset-0 bg-black/80 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        data-lenis-prevent
        className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-ink-2 ring-1 ring-white/15 shadow-2xl"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.96 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className="relative h-56 overflow-hidden">
          {item.imageUrl ? (
            <div className="absolute inset-0 bg-ink">
              <img src={item.imageUrl} alt={item.title} className="h-full w-full object-cover object-center" />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,10,0.32)_0%,rgba(7,7,10,0.24)_38%,rgba(13,12,18,0.88)_80%,rgba(13,12,18,0.98)_100%)]"
              />
              <span className="pointer-events-none absolute -bottom-8 right-4 select-none font-display text-[11rem] leading-none text-white/[0.08]">
                {item.number}
              </span>
            </div>
          ) : (
            <PosterBackdrop palette={item.palette}>
              <span className="pointer-events-none absolute -bottom-8 right-4 select-none font-display text-[11rem] leading-none text-white/[0.08]">
                {item.number}
              </span>
            </PosterBackdrop>
          )}
          <button
            type="button"
            onClick={onClose}
            data-cursor="close"
            aria-label="Close details"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-bone backdrop-blur hover:bg-black"
          >
            ✕
          </button>
          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">{item.kicker}</p>
            <h3 className="mt-1 font-display text-4xl leading-none tracking-wide text-bone sm:text-5xl">{item.title}</h3>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-mist">{item.roleOrStatus}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-bone/85">{item.summary}</p>

          <h4 className="mb-3 mt-7 text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">Key Highlights</h4>
          <ul className="space-y-3">
            {item.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm leading-relaxed text-bone/80">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: item.palette.accent }} />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <span key={t} className="glass rounded-full px-3 py-1 text-xs text-bone">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
            {item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                className="flex min-h-11 items-center gap-2 rounded-md bg-bone px-5 text-sm font-bold text-ink transition hover:bg-white"
              >
                {item.linkLabel ?? 'Open Link'} ↗
              </a>
            )}
            <button
              type="button"
              onClick={onConnect}
              className="glass flex min-h-11 items-center gap-2 rounded-md px-5 text-sm font-semibold text-bone transition hover:bg-white/15"
            >
              Discuss / Connect →
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
