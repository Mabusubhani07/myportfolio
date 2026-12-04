import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { profile, type PageId } from '../data/portfolio';
import { useFinePointer } from '../hooks/useMedia';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';
import { ExperienceMark } from './Poster';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } } };
const item = {
  hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
};

/**
 * Hero section — lives exclusively on the About page.
 * Showcases Mabusubhani's authentic personal portrait dissolved seamlessly into the
 * dark black/crimson/purple cinema atmosphere with counter-rotating orbital halo rings,
 * 3D pointer parallax, viewfinder crop marks, particles, light streaks, and magnetic buttons.
 */
export default function Hero({ onPlay, onNavigate }: { onPlay: () => void; onNavigate: (id: PageId) => void }) {
  const ref = useRef<HTMLElement>(null);
  const fine = useFinePointer();
  const { scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-28%']);
  const fade = useTransform(scrollYProgress, [0, 0.78], [1, 0]);
  const blackout = useTransform(scrollYProgress, [0.4, 1], [0, 1]);

  // pointer parallax (desktop)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const imgRotY = useTransform(px, [-1, 1], [-6, 6]);
  const imgRotX = useTransform(py, [-1, 1], [5, -5]);
  const imgShiftX = useTransform(px, [-1, 1], [-12, 12]);
  const frameShiftX = useTransform(px, [-1, 1], [10, -10]);
  const frameShiftY = useTransform(py, [-1, 1], [8, -8]);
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
        <div className="absolute right-[-10%] top-[-10%] h-[90vh] w-[80vw] rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.38),rgba(229,19,43,0.08)_55%,transparent)] blur-2xl lg:right-[-4%] lg:w-[60vw]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(90,20,120,0.28),transparent)] blur-2xl" />
      </motion.div>
      <Particles className="z-[1]" />
      <div aria-hidden className="absolute inset-0 z-[1] overflow-hidden">
        <span className="light-streak left-[40%] top-[22%] w-[50vw]" style={{ animationDelay: '1.2s' }} />
        <span className="light-streak left-[30%] top-[64%] w-[40vw]" style={{ animationDelay: '3.6s' }} />
        <span className="light-streak left-[55%] top-[44%] w-[30vw]" style={{ animationDelay: '5.2s' }} />
      </div>

      {/* Creative Studio Portrait Composition — rendered ONLY here on the About page */}
      <motion.div
        className="relative z-[2] mx-auto flex w-full max-w-[380px] items-center justify-center px-4 pt-24 sm:max-w-[440px] sm:pt-28 lg:absolute lg:inset-y-0 lg:right-[4vw] lg:mx-0 lg:w-[42vw] lg:max-w-[540px] lg:px-0 lg:pt-14 xl:right-[6vw]"
        style={{ y: imgY, scale: imgScale, opacity: fade }}
      >
        <motion.div
          className="relative flex w-full items-center justify-center"
          style={{ rotateY: imgRotY, rotateX: imgRotX, x: imgShiftX, transformPerspective: 1200 }}
          initial={{ opacity: 0, scale: 0.92, filter: 'blur(14px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.1 }}
        >
          {/* Ambient crimson & violet studio halo behind silhouette */}
          <div
            aria-hidden
            className="pointer-events-none absolute h-[86%] w-[86%] rounded-full bg-[radial-gradient(circle_at_50%_44%,rgba(229,19,43,0.42),rgba(124,58,237,0.24)_48%,transparent_74%)] blur-2xl"
          />

          {/* Outer slow-rotating crimson dashed orbital ring */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute h-[96%] w-[96%] rounded-full border border-dashed border-crimson-2/25"
            animate={{ rotate: 360 }}
            transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-crimson-2 shadow-[0_0_14px_#ff3d5a]" />
            <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#b98bff] shadow-[0_0_12px_#b98bff]" />
          </motion.div>

          {/* Inner counter-rotating subtle violet arc ring */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute h-[82%] w-[82%] rounded-full border border-white/[0.08] shadow-[inset_0_0_80px_rgba(90,20,120,0.22)]"
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          >
            <span className="absolute right-4 top-[22%] h-1.5 w-1.5 rounded-full bg-bone/70 shadow-[0_0_10px_#f4f1ec]" />
          </motion.div>

          {/* Subtle monumental M monogram behind portrait */}
          <span
            aria-hidden
            className="pointer-events-none absolute -top-6 select-none font-display text-[17rem] leading-none text-white/[0.03] sm:text-[21rem]"
          >
            M
          </span>

          {/* Parallax cinema viewfinder corner crop marks */}
          <motion.div aria-hidden style={{ x: frameShiftX, y: frameShiftY }} className="pointer-events-none absolute inset-4 z-20">
            <span className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-crimson-2/55" />
            <span className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-crimson-2/55" />
            <span className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#b98bff]/50" />
            <span className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#b98bff]/50" />
          </motion.div>

          {/* Seamless edge-dissolved authentic portrait (no hard box edges, no floating tags) */}
          <div className="relative aspect-[4/5] w-[92%] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem]">
            <img
              src={profile.portrait.src}
              srcSet={profile.portrait.srcSet}
              sizes="(max-width: 1024px) 380px, 500px"
              alt={profile.portrait.alt}
              className="h-full w-full object-cover object-top brightness-[0.9] contrast-[1.09] saturate-[0.92] [mask-image:radial-gradient(64%_70%_at_50%_40%,black_44%,rgba(0,0,0,0.72)_66%,transparent_98%)]"
            />
            {/* Crimson & deep purple studio rim light cast across the portrait edges */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_48%_at_86%_22%,rgba(229,19,43,0.34),transparent_68%),radial-gradient(55%_48%_at_14%_72%,rgba(124,58,237,0.32),transparent_68%)] mix-blend-screen"
            />
            {/* Smooth obsidian fade into the base */}
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-ink via-ink/65 to-transparent" />
          </div>

          {/* Minimalist studio signature anchored cleanly at the base */}
          <div className="pointer-events-none absolute bottom-3 z-20 flex flex-col items-center text-center">
            <span className="text-[9px] font-bold uppercase tracking-[0.42em] text-crimson-2/90">PORTFOLIO · &apos;29</span>
            <span className="mt-0.5 font-display text-2xl tracking-[0.14em] text-bone/95 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
              {profile.brandPrimary}
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Readability gradients */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[3] hidden bg-[linear-gradient(90deg,var(--color-ink)_0%,rgba(7,7,10,0.72)_34%,transparent_58%)] lg:block" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-36 bg-gradient-to-t from-ink to-transparent" />

      {/* Copy */}
      <motion.div
        className="gutter relative z-[4] flex flex-col justify-end pb-20 pt-10 sm:pb-24 lg:min-h-[100svh] lg:max-w-[54vw] lg:justify-center lg:pb-0 lg:pt-24"
        style={{ y: textY, opacity: fade }}
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item} className="mb-3 text-lg">
          <ExperienceMark />
        </motion.div>
        <motion.h1
          variants={item}
          className="font-display leading-[0.84] tracking-[0.02em] text-bone"
          style={{ fontSize: 'clamp(3.4rem, 10.5vw, 9.6rem)' }}
        >
          <span className="shimmer-text">{profile.brandPrimary}</span>
        </motion.h1>
        <motion.p variants={item} className="mt-1.5 font-sans text-xs font-bold tracking-[0.52em] text-crimson-2 sm:text-base sm:tracking-[0.6em]">
          {profile.brandTag}
        </motion.p>

        <motion.div variants={item} className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-medium text-mist">
          <span className="rounded border border-crimson-2/45 bg-crimson/10 px-2.5 py-0.5 text-[11px] font-bold tracking-[0.16em] text-bone">
            MAHE BLRU · 2029 CSE
          </span>
          <span className="h-1 w-1 rounded-full bg-smoke" />
          <span>{profile.location}</span>
        </motion.div>

        <motion.p variants={item} className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-bone/90 sm:text-xs sm:tracking-[0.34em]">
          {profile.tagline.join(' • ')}
        </motion.p>

        <motion.p variants={item} className="mt-4 max-w-xl text-[15px] leading-relaxed text-bone/80 sm:text-base">
          {profile.intro}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
          <Magnetic>
            <button
              type="button"
              data-cursor="play"
              onClick={onPlay}
              className="flex min-h-12 items-center gap-3 rounded-md bg-bone px-6 py-3 text-[15px] font-bold text-ink transition hover:bg-white sm:px-8"
            >
              Quick Overview <span>→</span>
            </button>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="glass flex min-h-12 items-center gap-3 rounded-md px-6 py-3 text-[15px] font-semibold text-bone transition hover:bg-white/15 sm:px-8"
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
        <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-mist">
          {profile.links.linkedin && (
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" data-cursor="link" className="transition hover:text-bone">
              LinkedIn <span className="text-crimson-2">↗</span>
            </a>
          )}
          {profile.links.github && (
            <a href={profile.links.github} target="_blank" rel="noreferrer" data-cursor="link" className="transition hover:text-bone">
              GitHub <span className="text-crimson-2">↗</span>
            </a>
          )}
          {profile.links.medium && (
            <a href={profile.links.medium} target="_blank" rel="noreferrer" data-cursor="link" className="transition hover:text-bone">
              Medium <span className="text-crimson-2">↗</span>
            </a>
          )}
        </motion.div>
      </motion.div>

      <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-[5] bg-ink" style={{ opacity: blackout }} />
    </section>
  );
}
