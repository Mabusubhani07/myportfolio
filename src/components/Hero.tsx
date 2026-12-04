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
 * Displays Mabusubhani's standing hands-folded 3D cutout freely in the crimson & purple
 * Hero atmosphere — no box, no tags, no emoji, preserving the original cinematic parallax & lighting.
 */
export default function Hero({ onPlay, onNavigate }: { onPlay: () => void; onNavigate: (id: PageId) => void }) {
  const ref = useRef<HTMLElement>(null);
  const fine = useFinePointer();
  const { scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-28%']);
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
        <div className="absolute right-[-10%] top-[-10%] h-[90vh] w-[80vw] rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.38),rgba(229,19,43,0.08)_55%,transparent)] blur-2xl lg:right-[-4%] lg:w-[60vw]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(90,20,120,0.28),transparent)] blur-2xl" />
      </motion.div>
      <Particles className="z-[1]" />
      <div aria-hidden className="absolute inset-0 z-[1] overflow-hidden">
        <span className="light-streak left-[40%] top-[22%] w-[50vw]" style={{ animationDelay: '1.2s' }} />
        <span className="light-streak left-[30%] top-[64%] w-[40vw]" style={{ animationDelay: '3.6s' }} />
        <span className="light-streak left-[55%] top-[44%] w-[30vw]" style={{ animationDelay: '5.2s' }} />
      </div>

      {/* Transparent standing hands-folded 3D model — no box, no tags, no emoji */}
      <motion.div
        className="relative z-[2] mx-auto flex h-[62svh] max-h-[660px] min-h-[420px] w-full max-w-[440px] items-end justify-center pt-20 sm:h-[68svh] sm:pt-24 lg:absolute lg:bottom-0 lg:left-auto lg:right-[4vw] lg:top-16 lg:h-auto lg:max-h-none lg:w-[44vw] lg:max-w-[540px] lg:pt-0 xl:right-[6vw]"
        style={{ y: imgY, scale: imgScale, opacity: fade }}
      >
        <motion.div
          className="relative flex h-full w-full items-end justify-center lg:h-[86vh]"
          style={{ x: imgShiftX, y: imgShiftY }}
          initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.25, ease: EASE, delay: 0.1 }}
        >
          {/* Ambient crimson & violet studio halo behind the cutout */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-[8%] left-1/2 h-[74%] w-[74%] -translate-x-1/2 rounded-full border border-crimson-2/20 shadow-[0_0_130px_rgba(229,19,43,0.36),inset_0_0_90px_rgba(124,58,237,0.22)]"
          />
          <img
            src="/assets/character/folded.webp"
            alt="Standing 3D model of Mabusubhani"
            draggable={false}
            className="relative z-10 h-[94%] w-auto max-w-full object-contain object-bottom drop-shadow-[0_28px_60px_rgba(0,0,0,0.75)] [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)]"
          />
        </motion.div>
      </motion.div>

      {/* Readability gradients */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[3] hidden bg-[linear-gradient(90deg,var(--color-ink)_0%,rgba(7,7,10,0.72)_34%,transparent_58%)] lg:block" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-32 bg-gradient-to-t from-ink to-transparent" />

      {/* Copy */}
      <motion.div
        className="gutter relative z-[4] flex flex-col justify-end pb-16 pt-8 sm:pb-20 lg:min-h-[100svh] lg:max-w-[54vw] lg:justify-center lg:pb-0 lg:pt-24"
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
