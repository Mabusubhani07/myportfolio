import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { skillCategories, type Skill } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';

/** Vibrant crimson & royal violet accent hues — cohesive with the obsidian-crimson-purple palette. */
const HUES = ['#ff3d5a', '#f43f5e', '#c084fc'];

export default function Skills() {
  const [cat, setCat] = useState(0);
  const category = skillCategories[cat];
  const hue = HUES[cat % HUES.length];

  return (
    <section className="relative py-12 sm:py-20">
      <SectionHeading
        kicker="Technical Landscape"
        title="Skill Universe"
        aside={<p className="max-w-xs text-sm text-mist">Hover or tap any card to see how each area applies across my academic and technical work.</p>}
      />

      <div className="gutter grid gap-8 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-14">
        {/* category list */}
        <div
          className="rail -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
          role="tablist"
          aria-label="Technical categories"
        >
          {skillCategories.map((c, i) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={i === cat}
              onClick={() => setCat(i)}
              className={`group relative shrink-0 rounded-lg px-4 py-3 text-left transition lg:px-5 ${i === cat ? 'text-bone' : 'text-mist/70 hover:text-bone'}`}
            >
              {i === cat && (
                <motion.span
                  layoutId="skill-tab"
                  className="absolute inset-0 rounded-lg bg-[linear-gradient(135deg,rgba(229,19,43,0.16),rgba(124,58,237,0.14))] ring-1 ring-white/15 backdrop-blur-md"
                  transition={{ duration: 0.45, ease: EASE }}
                />
              )}
              {i === cat && (
                <motion.span layoutId="skill-bar" className="absolute bottom-2 left-0 top-2 hidden w-[3px] rounded lg:block" style={{ background: hue }} />
              )}
              <span className="relative block font-display text-2xl tracking-wide lg:text-3xl">{c.title}</span>
              <span className="relative hidden text-xs text-mist/75 lg:block">
                {c.skills.length} skills · {c.subtitle}
              </span>
            </button>
          ))}
        </div>

        {/* skill cards */}
        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div key={category.id} initial="hidden" animate="show" exit="exit" transition={{ staggerChildren: 0.05 }}>
              <motion.p className="mb-5 text-sm text-mist" variants={{ hidden: { opacity: 0 }, show: { opacity: 1 }, exit: { opacity: 0 } }}>
                <span className="font-semibold text-bone">{category.title}</span> — {category.subtitle}
              </motion.p>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                {category.skills.map((s) => (
                  <SkillCard key={s.name} skill={s} hue={hue} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function SkillCard({ skill, hue }: { skill: Skill; hue: string }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.button
      type="button"
      onHoverStart={() => setOpen(true)}
      onHoverEnd={() => setOpen(false)}
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      variants={{
        hidden: { opacity: 0, y: 24, scale: 0.94, filter: 'blur(6px)' },
        show: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.55, ease: EASE } },
        exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
      }}
      whileHover={{ y: -6 }}
      className="group relative flex min-h-[152px] flex-col overflow-hidden rounded-xl bg-[linear-gradient(150deg,rgba(28,12,24,0.82),rgba(12,10,18,0.92))] p-4 text-left ring-1 ring-white/15 backdrop-blur-md transition-all duration-500 hover:ring-white/30"
      style={{
        boxShadow: open
          ? `0 20px 55px -12px ${hue}66, 0 0 0 1px ${hue}88`
          : `0 12px 30px -15px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)`,
      }}
    >
      {/* Top specular accent hairline */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-60 transition duration-500 group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${hue}, transparent)` }}
      />
      {/* Subtle resting & active corner aura */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-2xl transition duration-500 group-hover:opacity-65"
        style={{ background: hue }}
      />
      <div className="relative flex w-full items-start justify-between">
        <motion.span
          className="relative flex h-12 w-12 items-center justify-center rounded-lg font-display text-2xl tracking-wide"
          style={{
            background: `linear-gradient(145deg, ${hue}33, ${hue}12)`,
            color: '#f4f1ec',
            boxShadow: `inset 0 0 0 1px ${hue}77, 0 0 20px ${hue}26`,
          }}
          animate={open ? { rotate: [0, -8, 8, 0], scale: 1.08 } : { rotate: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
          aria-hidden
        >
          {skill.mono}
        </motion.span>
        <span className="text-xs text-mist transition group-hover:text-bone">{open ? '−' : '+'}</span>
      </div>
      <span className="relative mt-4 flex flex-wrap items-center gap-2 text-[15px] font-semibold text-bone">
        {skill.name}
        {skill.note && (
          <span className="rounded px-1.5 py-px text-[9px] font-bold uppercase tracking-wider text-white" style={{ background: hue }}>
            {skill.note}
          </span>
        )}
      </span>
      <AnimatePresence initial={false}>
        {open && skill.detail && (
          <motion.span
            className="relative mt-2 block text-[11px] leading-snug text-bone/80"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {skill.detail}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
