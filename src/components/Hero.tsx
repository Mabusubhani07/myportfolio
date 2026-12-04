import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { profile, type PageId } from '../data/portfolio';
import { useFinePointer } from '../hooks/useMedia';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } } };
const item = {
  hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
};

/**
 * Hero section — lives exclusively on the About page.
 * Pairs the hero typography tightly with Mabusubhani's transparent standing 3D model
 * inside a balanced centered container (zero wide middle gap, zero box or oval).
 */
export default function Hero({ onPlay, onNavigate }: { onPlay: () => void; onNavigate: (id: PageId) => void }) {
  const ref = useRef<HTMLElement>(null);
  const fine = useFinePointer();
  const { scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-26%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const blackout = useTransform(scrollYProgress, [0.45, 1], [0, 1]);

  // subtle pointer parallax (desktop)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const imgShiftX = useTransform(px, [-1, 1], [-10, 10]);
  const imgShiftY = useTransform(py, [-1, 1], [-6, 6]);
  const glowX = useTransform(px, [-1, 1], ['-6%', '6%']);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden"
      onPointerMove={(e) => {
        if (!fine) return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      {/* Original black, crimson & purple atmosphere */}
      <motion.div aria-hidden className="absolute inset-0" style={{ x: glowX }}>
        <div className="absolute right-[-6%] top-[-10%] h-[90vh] w-[75vw] rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.38),rgba(229,19,43,0.08)_55%,transparent)] blur-2xl lg:right-[2%] lg:w-[54vw]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(90,20,120,0.28),transparent)] blur-2xl" />
      </motion.div>
      <Particles className="z-[1]" />

      {/* Subtle bottom fade behind content so shoes stay 100% visible */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-20 bg-gradient-to-t from-ink to-transparent" />

      {/* Full-bleed edge-aligned Hero layout — matches Navbar gutter with zero outer border gap */}
      <div className="gutter relative z-[4] grid min-h-[100svh] w-full items-center gap-6 pb-14 pt-20 sm:pt-24 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.75fr)] lg:gap-4 lg:pb-8 lg:pt-20">
        {/* Left: Copy */}
        <motion.div
          className="order-2 flex flex-col justify-center lg:order-1"
          style={{ y: textY, opacity: fade }}
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.h1
            variants={item}
            className="whitespace-nowrap font-display leading-[0.84] tracking-[0.02em] text-bone"
            style={{ fontSize: 'clamp(3.2rem, 11.4vw, 12.2rem)' }}
          >
            <span className="shimmer-text">{profile.brandPrimary}</span>
          </motion.h1>

          <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-medium text-mist">
            <span className="rounded border border-crimson-2/45 bg-crimson/10 px-3 py-1 text-[11px] font-bold tracking-[0.18em] text-bone">
              MAHE BLRU · 2029 CSE
            </span>
            <span className="h-1 w-1 rounded-full bg-smoke" />
            <span>{profile.location}</span>
          </motion.div>

          <motion.p variants={item} className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-bone/90 sm:text-xs sm:tracking-[0.34em]">
            {profile.tagline.join(' • ')}
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-bone/80 sm:text-base lg:text-[18px]">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3.5">
            <Magnetic>
              <button
                type="button"
                data-cursor="play"
                onClick={onPlay}
                className="flex min-h-12 items-center gap-3 rounded-md bg-bone px-7 py-3.5 text-[15px] font-bold text-ink transition hover:bg-white sm:px-8"
              >
                Quick Overview <span>→</span>
              </button>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="glass flex min-h-12 items-center gap-3 rounded-md px-7 py-3.5 text-[15px] font-semibold text-bone transition hover:bg-white/15 sm:px-8"
              >
                <span className="text-xl leading-none">＋</span> Explore Projects
              </button>
            </Magnetic>
            <button
              type="button"
              onClick={() => scrollTo('#about-profile')}
              aria-label="Scroll to About Me"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-lg text-bone transition hover:border-bone hover:bg-white/10"
            >
              ⓘ
            </button>
          </motion.div>

          {/* Direct verified social links */}
          <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-mist">
            {profile.links.linkedin && (
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                className="rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2 transition hover:border-crimson-2/60 hover:bg-white/[0.08] hover:text-bone"
              >
                LinkedIn <span className="text-crimson-2">↗</span>
              </a>
            )}
            {profile.links.github && (
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                className="rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2 transition hover:border-crimson-2/60 hover:bg-white/[0.08] hover:text-bone"
              >
                GitHub <span className="text-crimson-2">↗</span>
              </a>
            )}
            {profile.links.medium && (
              <a
                href={profile.links.medium}
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                className="rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2 transition hover:border-crimson-2/60 hover:bg-white/[0.08] hover:text-bone"
              >
                Medium <span className="text-crimson-2">↗</span>
              </a>
            )}
          </motion.div>

          {/* Balanced lower-hero highlights strip filling the vertical space cleanly */}
          <motion.dl
            variants={item}
            className="mt-10 grid max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-3"
          >
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="group bg-ink-2/90 px-5 py-4 text-left transition hover:bg-white/[0.06]"
            >
              <dt className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">Selected Builds</dt>
              <dd className="mt-1.5 font-display text-2xl leading-none tracking-wide text-bone">03 Projects</dd>
              <dd className="mt-1 text-[11px] text-mist">StudyVerse · Axiom Map · B-Prism</dd>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('beyond-academics')}
              className="group bg-ink-2/90 px-5 py-4 text-left transition hover:bg-white/[0.06]"
            >
              <dt className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">Social Initiative</dt>
              <dd className="mt-1.5 font-display text-2xl leading-none tracking-wide text-bone">MCA · NSWS</dd>
              <dd className="mt-1 text-[11px] text-mist">Under formal approval</dd>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('beyond-academics')}
              className="group bg-ink-2/90 px-5 py-4 text-left transition hover:bg-white/[0.06]"
            >
              <dt className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">Leadership &amp; Writing</dt>
              <dd className="mt-1.5 font-display text-2xl leading-none tracking-wide text-bone">Gemini · VSO</dd>
              <dd className="mt-1 text-[11px] text-mist">Ambassador · Kindle &amp; Medium</dd>
            </button>
          </motion.dl>
        </motion.div>

        {/* Right: Transparent standing hands-folded 3D model — balanced full-bleed height, shoes fully visible */}
        <motion.div
          className="order-1 flex h-[52svh] max-h-[560px] min-h-[360px] w-full items-center justify-center lg:order-2 lg:h-[78svh] lg:max-h-[710px]"
          style={{ y: imgY, scale: imgScale, opacity: fade }}
        >
          <motion.div
            className="relative flex h-full w-full items-center justify-center"
            style={{ x: imgShiftX, y: imgShiftY }}
            initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.25, ease: EASE, delay: 0.1 }}
          >
            <img
              src="/assets/character/folded.webp"
              alt="Standing 3D model of Mabusubhani"
              draggable={false}
              className="relative z-10 h-full w-auto max-w-full object-contain object-center"
            />
          </motion.div>
        </motion.div>
      </div>

      <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-[5] bg-ink" style={{ opacity: blackout }} />
    </section>
  );
}
