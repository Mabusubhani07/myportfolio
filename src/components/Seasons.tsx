import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile, seasons } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';
import EpisodeCard from './EpisodeCard';

export default function Seasons() {
  const [active, setActive] = useState(0);
  const season = seasons[active];

  return (
    <section className="relative py-12 sm:py-16">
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
            {season.episodes.length < 3 && <CampusCard semester={season.number} />}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

/** Atmospheric MAHE Bengaluru campus visual card that balances 2-item semesters cleanly. */
function CampusCard({ semester }: { semester: number }) {
  return (
    <motion.article
      className="h-full md:col-span-2 lg:col-span-1"
      initial={{ opacity: 0, y: 30, rotateY: -6 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
    >
      <Tilt max={6} className="group h-full rounded-xl">
        <div className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-xl bg-ink-2 ring-1 ring-white/10 transition duration-500 group-hover:ring-crimson-2/60">
          <img
            src="/assets/mahe-bengaluru.webp"
            alt="MAHE Bengaluru Campus"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-cine)] group-hover:scale-105"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(80%_70%_at_80%_20%,rgba(229,19,43,0.18),transparent_65%),linear-gradient(180deg,rgba(7,7,10,0.28)_0%,rgba(7,7,10,0.45)_48%,rgba(7,7,10,0.94)_100%)]"
          />

          <div className="relative z-10 flex items-center justify-between p-4">
            <span className="rounded bg-black/60 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.22em] text-crimson-2 ring-1 ring-white/10 backdrop-blur">
              CAMPUS
            </span>
            <span className="rounded border border-white/20 bg-black/50 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-bone backdrop-blur">
              SEM {semester}
            </span>
          </div>

          <div className="relative z-10 p-5 [transform:translateZ(26px)]">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-crimson-2">{profile.location}</p>
            <h4 className="mt-1 font-display text-3xl leading-none tracking-wide text-bone sm:text-4xl">{profile.institution}</h4>
            <p className="mt-2 text-xs leading-relaxed text-bone/80">
              {profile.institutionFull} — {profile.degree}.
            </p>
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}
