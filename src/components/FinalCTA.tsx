import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { profile, type PageId } from '../data/portfolio';
import { EASE, Magnetic, Particles } from './fx';
import { ExperienceMark } from './Poster';

export default function FinalCTA({
  onReplay,
  onNavigate,
}: {
  onReplay: () => void;
  onNavigate: (id: PageId) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.25'] });
  const spacing = useTransform(scrollYProgress, [0, 1], ['0.55em', '0.02em']);
  const blur = useTransform(scrollYProgress, [0, 1], ['blur(14px)', 'blur(0px)']);
  const opacity = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  const externalCtas = [
    profile.email
      ? { label: 'Email Me', href: `mailto:${profile.email}`, primary: true, cursor: 'play' }
      : null,
    profile.links.linkedin ? { label: 'LinkedIn', href: profile.links.linkedin, primary: false, cursor: 'link' } : null,
    profile.links.github ? { label: 'GitHub', href: profile.links.github, primary: false, cursor: 'link' } : null,
    profile.links.medium ? { label: 'Medium', href: profile.links.medium, primary: false, cursor: 'link' } : null,
  ].filter(Boolean) as { label: string; href: string; primary: boolean; cursor: string }[];

  return (
    <section id="contact-finale" ref={ref} className="relative flex min-h-[82svh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_60%,rgba(229,19,43,0.22),transparent_70%),radial-gradient(45%_45%_at_18%_78%,rgba(90,20,120,0.24),transparent_70%)]"
      />
      <Particles count={36} />

      <motion.p
        className="relative mb-6 text-[11px] font-bold uppercase tracking-[0.5em] text-crimson-2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Get In Touch
      </motion.p>
      <motion.h2
        className="relative font-display leading-[0.85] text-bone"
        style={{ fontSize: 'clamp(3.2rem, 12vw, 11rem)', letterSpacing: spacing, filter: blur, opacity }}
      >
        LET&apos;S CONNECT.
      </motion.h2>

      <motion.div
        className="relative mt-10"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-8% 0px' }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
      >
        <p className="font-sans text-2xl font-semibold tracking-[0.2em] text-bone sm:text-3xl">
          {profile.brandPrimary} — {profile.brandTag}
        </p>
        <p className="mt-2 text-xs font-semibold tracking-[0.34em] text-mist sm:text-sm">
          {profile.degree.toUpperCase()} · {profile.institution.toUpperCase()}
        </p>
      </motion.div>

      <motion.div
        className="relative mt-10 flex flex-wrap justify-center gap-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.08, delayChildren: 0.25 }}
      >
        {externalCtas.map((c) => (
          <motion.div
            key={c.label}
            variants={{ hidden: { opacity: 0, y: 20, scale: 0.92 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } } }}
          >
            <Magnetic>
              <a
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                data-cursor={c.cursor}
                className={`flex min-h-12 items-center gap-2 rounded-full px-7 text-sm font-bold tracking-[0.12em] transition ${
                  c.primary
                    ? 'bg-crimson text-white shadow-[0_0_50px_rgba(229,19,43,0.5)] hover:bg-crimson-2'
                    : 'border border-white/25 text-bone hover:border-bone hover:bg-white/10'
                }`}
              >
                {c.label.toUpperCase()}
                {c.primary ? <span>→</span> : <span className="text-mist">↗</span>}
              </a>
            </Magnetic>
          </motion.div>
        ))}

        <motion.div variants={{ hidden: { opacity: 0, y: 20, scale: 0.92 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } } }}>
          <Magnetic>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              data-cursor="play"
              className="flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white shadow-[0_0_50px_rgba(229,19,43,0.5)] transition hover:bg-crimson-2"
            >
              EXPLORE PROJECTS <span>→</span>
            </button>
          </Magnetic>
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 20, scale: 0.92 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } } }}>
          <Magnetic>
            <button
              type="button"
              onClick={() => onNavigate('beyond-academics')}
              className="flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone hover:bg-white/10"
            >
              BEYOND ACADEMICS <span className="text-mist">→</span>
            </button>
          </Magnetic>
        </motion.div>
      </motion.div>

      <div className="relative mt-14 flex flex-wrap justify-center gap-6 text-xs font-semibold tracking-[0.24em] text-smoke">
        <button type="button" onClick={() => onNavigate('about')} className="transition hover:text-bone">
          ↑ BACK TO ABOUT
        </button>
        <button type="button" onClick={onReplay} className="transition hover:text-bone">
          REPLAY INTRO
        </button>
      </div>

      <footer className="absolute inset-x-0 bottom-0 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center">
        <div className="mb-2 text-base">
          <ExperienceMark />
        </div>
        <p className="text-[11px] leading-relaxed text-smoke">
          © {new Date().getFullYear()} {profile.brandPrimary} — {profile.brandTag}. {profile.degree}, {profile.institution}.
        </p>
      </footer>
    </section>
  );
}
