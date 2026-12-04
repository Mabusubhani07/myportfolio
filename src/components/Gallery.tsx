import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { galleryCategories, galleryItems, type GalleryCategory, type GalleryItem } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE, Tilt } from './fx';
import { PageBanner } from './PageChrome';
import { GalleryArt } from './Poster';

const CATEGORY_LABELS: Record<Exclude<GalleryCategory, 'all'>, string> = {
  certificates: 'Certificates',
  achievements: 'Achievements',
  team: 'Team Photographs',
};

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeCategory === 'all' ? galleryItems : galleryItems.filter((item) => item.category === activeCategory);

  const currentCatMeta = galleryCategories.find((c) => c.id === activeCategory)!;

  const counts: Record<GalleryCategory, number> = {
    all: galleryItems.length,
    certificates: galleryItems.filter((i) => i.category === 'certificates').length,
    achievements: galleryItems.filter((i) => i.category === 'achievements').length,
    team: galleryItems.filter((i) => i.category === 'team').length,
  };

  return (
    <>
      <PageBanner
        kicker="05 · Visual Archive"
        title="Gallery"
        subtitle="Curated visual archive organized across Certificates, Achievements, and Team Photographs."
      >
        <div className="rail -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pt-2" role="tablist" aria-label="Gallery categories">
          {galleryCategories.map((c) => {
            const active = activeCategory === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(c.id);
                  setLightboxIndex(null);
                }}
                className={`relative flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                  active ? 'text-ink' : 'border border-white/10 text-mist hover:border-white/30 hover:text-bone'
                }`}
              >
                {active && <motion.span layoutId="gallery-pill" className="absolute inset-0 rounded-full bg-bone" transition={{ duration: 0.45, ease: EASE }} />}
                <span className="relative">{c.label}</span>
                <span className={`relative text-[10px] ${active ? 'text-ink/70' : 'text-smoke'}`}>{counts[c.id]}</span>
              </button>
            );
          })}
        </div>
      </PageBanner>

      <section className="relative py-12 sm:py-16">
        <div className="gutter">
          {/* Category context strip */}
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-crimson-2">Active Collection</p>
              <h3 className="mt-1 font-display text-4xl tracking-wide text-bone sm:text-5xl">{currentCatMeta.label}</h3>
            </div>
            <p className="max-w-md text-sm text-mist">{currentCatMeta.description}</p>
          </div>

          <AnimatePresence mode="wait">
            {visibleItems.length === 0 ? (
              <motion.div
                key={`empty-${activeCategory}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-ink-2/70 px-6 py-14 text-center"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-crimson-2">{currentCatMeta.label}</p>
                <p className="mt-2 font-display text-3xl tracking-wide text-bone sm:text-4xl">Coming Soon</p>
                <p className="mt-2 max-w-md text-sm text-mist">
                  No photographs have been added to {currentCatMeta.label} yet. New items will appear here as soon as they are uploaded.
                </p>
              </motion.div>
            ) : (
            <motion.div
              key={activeCategory}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              {visibleItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-4% 0px' }}
                  transition={{ duration: 0.65, delay: Math.min(idx, 5) * 0.06, ease: EASE }}
                >
                  <Tilt max={6} className="group h-full rounded-2xl">
                    <article
                      role="button"
                      tabIndex={0}
                      data-cursor="view"
                      onClick={() => setLightboxIndex(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setLightboxIndex(idx);
                        }
                      }}
                      aria-label={`Preview ${item.title}`}
                      className="focus-ring flex h-full flex-col overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/10 transition duration-500 group-hover:ring-crimson-2/60"
                    >
                      <div className="relative aspect-[16/11] overflow-hidden bg-ink">
                        {item.imageUrl ? (
                          <div
                            className={`h-full w-full ${
                              item.imageFit === 'contain'
                                ? 'bg-[radial-gradient(80%_70%_at_50%_40%,rgba(229,19,43,0.16),rgba(14,14,19,0.95)_75%)] p-2.5'
                                : ''
                            }`}
                          >
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              loading="lazy"
                              style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
                              className={`h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-cine)] group-hover:scale-105 ${
                                item.imageFit === 'contain' ? 'rounded-md object-contain shadow-[0_12px_32px_rgba(0,0,0,0.65)]' : 'object-cover'
                              }`}
                            />
                          </div>
                        ) : (
                          <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-cine)] group-hover:scale-110">
                            <GalleryArt id={item.id} category={item.category} palette={item.palette} />
                          </div>
                        )}
                        {!item.imageUrl && (
                          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                        )}
                        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                          <span className="rounded bg-black/70 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.22em] text-crimson-2 ring-1 ring-white/10 backdrop-blur">
                            {CATEGORY_LABELS[item.category]}
                          </span>
                        </div>
                        <span className="absolute right-3.5 top-3.5 rounded border border-white/20 bg-black/65 px-2 py-0.5 text-[10px] font-medium text-mist backdrop-blur">
                          {item.imageUrl ? (item.category === 'certificates' ? 'Certificate' : 'Photo') : 'Highlight'}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <h4 className="font-display text-3xl leading-[0.94] tracking-wide text-bone">{item.title}</h4>
                        <div className="mt-2 flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-bone/90">{item.subtitle}</span>
                          <span className="shrink-0 text-[11px] text-smoke">{item.date}</span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-mist">{item.description}</p>
                        <div className="mt-auto flex items-center justify-between pt-4 text-xs font-semibold text-crimson-2">
                          <span>{item.imageUrl ? 'View Full Frame' : 'View Highlight'}</span>
                          <span className="transition-transform group-hover:translate-x-1">→</span>
                        </div>
                      </div>
                    </article>
                  </Tilt>
                </motion.div>
              ))}
            </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <AnimatePresence>
        {lightboxIndex !== null && visibleItems[lightboxIndex] && (
          <GalleryLightbox
            items={visibleItems}
            index={lightboxIndex}
            onChange={setLightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function GalleryLightbox({
  items,
  index,
  onChange,
  onClose,
}: {
  items: GalleryItem[];
  index: number;
  onChange: (next: number) => void;
  onClose: () => void;
}) {
  useScrollLock(true);
  const item = items[index];

  const prev = useCallback(() => onChange((index - 1 + items.length) % items.length), [index, items.length, onChange]);
  const next = useCallback(() => onChange((index + 1) % items.length), [index, items.length, onChange]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  return (
    <motion.div
      className="fixed inset-0 z-[140] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/88 backdrop-blur-md" onClick={onClose} />
      <motion.div
        data-lenis-prevent
        className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/15 shadow-2xl"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className="relative aspect-[16/10] max-h-[54vh] w-full overflow-hidden bg-black">
          {item.imageUrl ? (
            <img src={item.imageUrl} alt={item.title} className="h-full w-full object-contain" />
          ) : (
            <GalleryArt id={`lb-${item.id}`} category={item.category} palette={item.palette} />
          )}
          <button
            type="button"
            onClick={onClose}
            data-cursor="close"
            aria-label="Close lightbox"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-bone backdrop-blur hover:bg-black"
          >
            ✕
          </button>
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous item"
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-xl text-bone backdrop-blur transition hover:border-bone hover:bg-black"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next item"
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-xl text-bone backdrop-blur transition hover:border-bone hover:bg-black"
              >
                ›
              </button>
            </>
          )}
        </div>

        <div className="overflow-y-auto p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">
              {CATEGORY_LABELS[item.category]} · {index + 1} / {items.length}
            </span>
            <span className="text-xs text-smoke">
              {item.date} <span className="hidden sm:inline">· ← → · ESC</span>
            </span>
          </div>
          <h3 className="mt-2 font-display text-4xl leading-none tracking-wide text-bone">{item.title}</h3>
          <p className="mt-1 text-sm font-medium text-mist">{item.subtitle}</p>
          <p className="mt-4 text-sm leading-relaxed text-bone/80">{item.description}</p>
          {item.verifyUrl && (
            <div className="mt-6">
              <a
                href={item.verifyUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-bone px-5 text-sm font-bold text-ink transition hover:bg-white"
              >
                Verify Credential ↗
              </a>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
