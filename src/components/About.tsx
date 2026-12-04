import { motion } from 'framer-motion';
import { pages, palettes, profile, type PageId } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';
import { PosterBackdrop } from './Poster';

export default function About({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  return (
    <section id="about-profile" className="relative scroll-mt-16 py-16 sm:py-24">
      <SectionHeading kicker="01 · Profile" title="About Me" />
      <div className="gutter grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        {/* Left editorial chapter dossier card (keeps portrait strictly once in the Hero above) */}
        <motion.div
          className="mx-auto w-full max-w-md lg:max-w-none"
          initial={{ opacity: 0, scale: 0.92, filter: 'blur(12px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <Tilt max={5} className="rounded-2xl">
            <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 sm:min-h-[480px] sm:p-8">
              <PosterBackdrop palette={palettes.violet}>
                <span className="pointer-events-none absolute -bottom-10 -right-4 select-none font-display text-[16rem] leading-none text-white/[0.045]">
                  M
                </span>
              </PosterBackdrop>
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-crimson-2">PORTFOLIO INDEX</span>
                <span className="rounded border border-white/25 px-2 py-0.5 text-[10px] font-bold tracking-wider text-bone">6 PAGES</span>
              </div>

              <div className="relative z-10 my-8 space-y-2.5">
                {pages.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onNavigate(p.id)}
                    data-cursor="play"
                    className="group flex w-full items-center justify-between rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-left backdrop-blur transition hover:border-crimson-2/60 hover:bg-black/55"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-display text-xl text-crimson-2">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="text-sm font-medium text-bone transition group-hover:text-white">{p.title}</span>
                    </span>
                    <span className="flex items-center gap-2 text-xs text-smoke transition group-hover:translate-x-1 group-hover:text-crimson-2">
                      {p.id === 'about' && <span className="h-1.5 w-1.5 rounded-full bg-crimson-2" />}→
                    </span>
                  </button>
                ))}
              </div>

              <div className="relative z-10 flex items-end justify-between border-t border-white/10 pt-4">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.3em] text-mist">{profile.institution.toUpperCase()}</p>
                  <p className="font-display text-2xl leading-none tracking-wide text-bone">{profile.brandPrimary}</p>
                </div>
                <span className="text-[11px] font-semibold tracking-[0.2em] text-crimson-2">{profile.brandTag}</span>
              </div>
            </div>
          </Tilt>
        </motion.div>

        {/* Right editorial copy, quick facts & focus areas */}
        <div>
          <motion.p
            className="font-serif text-[clamp(1.6rem,3.2vw,2.6rem)] italic leading-[1.16] text-bone"
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
          >
            “{profile.aboutQuote}”
          </motion.p>
          <p className="mt-4 text-sm text-mist">
            — {profile.fullName} · {profile.degree}, {profile.institution}
          </p>

          <motion.dl
            className="mt-10 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.08 }}
          >
            {profile.quickFacts.map((f) => (
              <motion.div
                key={f.label}
                className="bg-ink-2 p-5"
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
              >
                <dt className="text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">{f.label}</dt>
                <dd className="mt-2 text-base font-semibold text-bone">{f.value}</dd>
                <dd className="mt-0.5 text-xs text-mist">{f.sub}</dd>
              </motion.div>
            ))}
          </motion.dl>

          <div className="mt-8">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">What I Build &amp; Explore</p>
            <div className="flex flex-wrap gap-2">
              {profile.focusAreas.map((area) => (
                <span key={area} className="glass rounded-full px-3.5 py-1.5 text-xs font-medium text-bone">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
