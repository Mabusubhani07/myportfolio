import { useState } from 'react';
import { motion } from 'framer-motion';
import { education, profile, seasons, skillCategories } from '../data/portfolio';
import { EASE, Magnetic, SectionHeading } from './fx';

/** Strictly Academic & Technical Dossier preview + optional Resume PDF viewer/download. */
export default function ResumeSection({ onView }: { onView: () => void }) {
  const hasPdf = Boolean(profile.resumePdf);
  const totalSkills = skillCategories.reduce((n, c) => n + c.skills.length, 0);

  return (
    <section className="relative py-12 sm:py-20">
      <SectionHeading kicker="Academic Record" title="Academic Summary" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 50, rotateX: 8 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 1, ease: EASE }}
          style={{ transformPerspective: 1600 }}
        >
          <CollapsibleSheet />
        </motion.div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-serif text-3xl italic leading-tight text-bone">Academic &amp; technical foundation, on one sheet.</p>
          <p className="mt-3 text-sm leading-relaxed text-mist">
            Education at {profile.institution}, core computer science areas, technical stack, and hackathon milestones.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Magnetic className="w-full">
              <button
                type="button"
                data-cursor="view"
                onClick={onView}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-bone px-6 text-[15px] font-bold text-ink transition hover:bg-white"
              >
                {hasPdf ? 'View Resume →' : 'View Academic Sheet →'}
              </button>
            </Magnetic>
            {hasPdf && (
              <Magnetic className="w-full">
                <a
                  href={profile.resumePdf}
                  download="Mabusubhani_Resume.pdf"
                  data-cursor="link"
                  className="glass flex min-h-12 w-full items-center justify-center gap-2 rounded-md px-6 text-[15px] font-semibold text-bone transition hover:bg-white/15"
                >
                  ⤓ Download Resume
                </a>
              </Magnetic>
            )}
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-white/10 text-center">
            {[
              { v: 'CSE', k: 'Branch' },
              { v: String(seasons.length).padStart(2, '0'), k: 'Semesters' },
              { v: String(totalSkills), k: 'Focus Areas' },
            ].map((s) => (
              <div key={s.k} className="bg-ink-2 px-2 py-4">
                <dd className="font-display text-3xl leading-none text-bone">{s.v}</dd>
                <dt className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">{s.k}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function CollapsibleSheet() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <div className={`overflow-hidden transition-[max-height] duration-700 ease-[var(--ease-cine)] md:max-h-none ${open ? 'max-h-[4000px]' : 'max-h-[480px]'}`}>
        <ResumeSheet />
      </div>
      {!open && (
        <div className="absolute inset-x-0 bottom-0 flex h-40 items-end justify-center rounded-b-2xl bg-gradient-to-t from-ink via-ink/85 to-transparent pb-4 md:hidden">
          <button type="button" onClick={() => setOpen(true)} className="glass min-h-11 rounded-full px-5 text-sm font-semibold text-bone">
            Expand academic sheet ↓
          </button>
        </div>
      )}
    </div>
  );
}

function H({ children }: { children: string }) {
  return <h4 className="mb-3 mt-7 border-b border-white/10 pb-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2 first:mt-0">{children}</h4>;
}

export function ResumeSheet() {
  const hackathons = (seasons.find((s) => s.number === 3)?.episodes ?? []).filter((e) => e.tags.some((t) => /hackathon|hacksprint|adobe|powernext/i.test(t)));

  return (
    <article className="relative overflow-hidden rounded-2xl bg-[linear-gradient(180deg,rgba(18,18,24,0.92),rgba(12,12,17,0.95))] p-6 ring-1 ring-white/10 backdrop-blur-md sm:p-10">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson-2/70 to-transparent" />
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <p className="text-[10px] font-bold tracking-[0.34em] text-smoke">ACADEMIC &amp; TECHNICAL PROFILE</p>
          <h3 className="mt-1 font-display text-[clamp(1.9rem,4.4vw,3.2rem)] leading-[0.9] tracking-wide text-bone">{profile.fullName}</h3>
          <p className="mt-1 text-xs text-mist">
            {profile.degree} · {profile.institution}
          </p>
        </div>
        <div className="text-xs leading-relaxed text-mist sm:text-right">
          <p className="text-bone/85">{profile.location}</p>
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="block hover:text-bone">
              {profile.email}
            </a>
          )}
          <div className="mt-1 flex flex-wrap gap-2.5 sm:justify-end">
            {profile.links.linkedin && (
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-bone">
                LinkedIn ↗
              </a>
            )}
            {profile.links.github && (
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="hover:text-bone">
                GitHub ↗
              </a>
            )}
            {profile.links.medium && (
              <a href={profile.links.medium} target="_blank" rel="noreferrer" className="hover:text-bone">
                Medium ↗
              </a>
            )}
          </div>
        </div>
      </header>

      <div className="grid gap-x-10 md:grid-cols-[1.35fr_1fr]">
        <div>
          <H>Education</H>
          {education.map((e) => (
            <div key={e.school} className="mb-4">
              <div className="flex flex-wrap justify-between gap-x-3">
                <p className="text-sm font-semibold text-bone">
                  {e.school} — {e.place}
                </p>
                <p className="text-xs text-smoke">{e.period}</p>
              </div>
              <p className="text-xs text-mist">{e.degree}</p>
              <ul className="mt-2.5 space-y-1.5">
                {e.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-xs leading-relaxed text-mist">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-crimson-2" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {hackathons.length > 0 && (
            <>
              <H>Technical Hackathons</H>
              <ul className="space-y-2.5">
                {hackathons.map((h) => (
                  <li key={h.code} className="text-xs leading-relaxed text-mist">
                    <span className="font-semibold text-bone">{h.title}</span>
                    <span className="text-smoke"> · {h.runtime}</span>
                    <p className="mt-0.5 text-mist">{h.description}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div>
          <H>Technical Capabilities</H>
          <div className="space-y-3">
            {skillCategories.map((c) => (
              <div key={c.id}>
                <p className="text-xs font-semibold text-bone">{c.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-mist">{c.skills.map((s) => s.name).join(', ')}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
