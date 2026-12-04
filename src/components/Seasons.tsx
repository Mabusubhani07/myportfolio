import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { seasons } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';
import EpisodeCard from './EpisodeCard';

export default function Seasons() {
  const [active, setActive] = useState(0);
  const season = seasons[active];

  return (
    <section className="relative overflow-hidden py-12 sm:py-16">
      {/* Subtle atmospheric MAHE Bengaluru campus silhouette / shadow blended into the right-side backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-0 w-full lg:w-[68%]">
        <div className="relative h-full w-full [mask-image:radial-gradient(78%_76%_at_76%_54%,black_15%,rgba(0,0,0,0.45)_52%,transparent_84%)]">
          <img
            src="/assets/mahe-bengaluru.webp"
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-center opacity-[0.28] grayscale contrast-[1.2] brightness-[0.65]"
          />
          <div className="absolute inset-0 bg-[radial-gradient(65%_65%_at_75%_45%,rgba(229,19,43,0.28),transparent_70%),radial-gradient(60%_60%_at_55%_80%,rgba(90,20,120,0.32),transparent_72%)] mix-blend-color" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />
        </div>
      </div>

      <div className="relative z-10">
        <SectionHeading
          kicker="Academic & Technical Timeline"
          title="The Progression"
          aside={<p className="max-w-xs text-sm text-mist">Select a semester to explore the academic and technical progression.</p>}
        />

        {/* semester selector */}
        <div className="rail gutter mb-8 flex gap-2 overflow-x-auto" role="tablist" aria-label="Academic semesters">
          {seasons.map((s, i) => (
            <button
              key={s.number}
              role="tab"
              aria-selected={i === active}
              type="button"
              onClick={() => setActive(i)}
              className={`relative shrink-0 rounded-full px-5 py-2.5 text-left transition ${i === active ? 'text-ink' : 'text-mist hover:text-bone'}`}
            >
              {i === active && <motion.span layoutId="season-pill" className="absolute inset-0 rounded-full bg-bone" transition={{ duration: 0.5, ease: EASE }} />}
              <span className="relative block text-[10px] font-bold tracking-[0.24em]">B.TECH CSE</span>
              <span className="relative block whitespace-nowrap text-sm font-semibold">{s.title}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={season.number}
            initial={{ opacity: 0, x: 32, filter: 'blur(8px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, x: -32, filter: 'blur(8px)' }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="gutter mb-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="font-display text-4xl tracking-wide text-bone sm:text-5xl">
                <span className="text-outline mr-2">SEM</span>
                {season.number}
              </h3>
              <span className="text-sm text-mist">
                {season.period} · {season.episodes.length} {season.episodes.length === 1 ? 'Milestone' : 'Milestones'}
              </span>
            </div>
            <p className="gutter max-w-3xl text-[15px] leading-relaxed text-bone/75">{season.synopsis}</p>

            <div className="gutter grid gap-5 py-8 md:grid-cols-2 lg:grid-cols-3 [perspective:1200px]">
              {season.episodes.map((e, i) => (
                <EpisodeCard key={e.code} episode={e} index={i} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
