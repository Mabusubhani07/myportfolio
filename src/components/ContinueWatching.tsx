import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { pages, type PageId } from '../data/portfolio';
import { useFinePointer } from '../hooks/useMedia';
import { EASE, RevealText } from './fx';
import { PosterBackdrop } from './Poster';
import { RailButtons } from './Rail';

/**
 * Continue Exploring rail — navigates directly across all six standalone pages,
 * preserving the signature hover-expanding card shift, crimson progress bars,
 * and horizontal rail navigation.
 */
export default function ContinueWatching({
  currentPage,
  order,
  visited,
  onNavigate,
}: {
  currentPage: PageId;
  order?: PageId[];
  visited: Set<PageId>;
  onNavigate: (id: PageId) => void;
}) {
  const fine = useFinePointer();
  const [hovered, setHovered] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const orderedPages = order
    ? order.map((id) => pages.find((p) => p.id === id)!).filter(Boolean)
    : pages;

  return (
    <section aria-labelledby="continue-title" className="relative z-10 border-t border-white/[0.06] pb-14 pt-8 sm:pt-12">
      <div className="gutter mb-4 flex items-end justify-between">
        <RevealText as="h2" text="Explore Portfolio" className="font-sans text-lg font-semibold tracking-tight text-bone sm:text-2xl" />
        <span className="hidden text-xs text-smoke sm:block">Six independently navigable sections</span>
      </div>
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-3 overflow-x-auto py-8 sm:gap-4" data-cursor={fine ? undefined : 'drag'}>
          {orderedPages.map((p, i) => {
            const isCurrent = p.id === currentPage;
            const isVisited = visited.has(p.id);
            const barValue = isCurrent ? 1 : isVisited ? 0.72 : 0.08;
            const shift = fine && hovered !== null && hovered !== i ? (i < hovered ? -14 : 14) : 0;

            return (
              <motion.button
                key={p.id}
                type="button"
                data-cursor="play"
                onClick={() => onNavigate(p.id)}
                onHoverStart={() => setHovered(i)}
                onHoverEnd={() => setHovered(null)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                className="group relative aspect-video w-[72vw] shrink-0 snap-start overflow-visible text-left sm:w-[42vw] md:w-[30vw] lg:w-[23vw]"
                initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-5% 0px' }}
                animate={{ x: shift, scale: fine && hovered === i ? 1.08 : 1, zIndex: hovered === i ? 10 : 1 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0 }}
              >
                <div
                  className={`relative h-full w-full overflow-hidden rounded-lg ring-1 transition duration-500 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,61,90,0.65)] ${
                    isCurrent ? 'ring-crimson-2/70' : 'ring-white/10'
                  }`}
                >
                  <motion.div className="absolute inset-0" animate={{ scale: hovered === i ? 1.12 : 1 }} transition={{ duration: 0.8, ease: EASE }}>
                    <PosterBackdrop palette={p.palette}>
                      <span className="absolute -right-2 -top-6 font-display text-[7.5rem] leading-none text-white/[0.07] sm:text-[8.5rem]">{p.glyph}</span>
                    </PosterBackdrop>
                  </motion.div>
                  <div className="absolute inset-0 flex flex-col justify-end p-4">
                    <span className="mb-1 text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">{p.episodeCode}</span>
                    <span className="font-display text-2xl leading-none tracking-wide text-bone transition-transform duration-500 group-hover:-translate-y-1 sm:text-3xl">
                      {p.title}
                    </span>
                    <span className="mt-1 text-xs text-mist opacity-100 transition duration-500 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      {p.meta}
                    </span>
                  </div>
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/40 text-xs text-bone backdrop-blur transition duration-500 group-hover:scale-110 group-hover:border-bone group-hover:bg-bone group-hover:text-ink">
                    →
                  </span>
                </div>
                <div className="mt-2 h-[3px] w-full overflow-hidden rounded bg-white/15">
                  <motion.div className="h-full origin-left bg-crimson" animate={{ scaleX: barValue }} transition={{ duration: 0.6 }} />
                </div>
              </motion.button>
            );
          })}
        </div>
        <RailButtons rail={rail} />
      </div>
    </section>
  );
}
