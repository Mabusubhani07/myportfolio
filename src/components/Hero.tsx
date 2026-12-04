import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { pages, profile, type PageId } from '../data/portfolio';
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
 * Displays Mabusubhani's personal portrait (the ONLY place on the site where it appears),
 * preserving the original black/crimson/purple atmospheric lighting, particles, light streaks,
 * 3D pointer parallax, scroll parallax, floating glass chips, and magnetic buttons.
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
  const imgRotY = useTransform(px, [-1, 1], [-5, 5]);
  const imgRotX = useTransform(py, [-1, 1], [4, -4]);
  const imgShiftX = useTransform(px, [-1, 1], [-10, 10]);
  const chipX = useTransform(px, [-1, 1], [18, -18]);
  const chipY = useTransform(py, [-1, 1], [12, -12]);
  const glowX = useTransform(px, [-1, 1], ['-6%', '6%']);

  const meta = [profile.degree, profile.institution, `${pages.length} Sections`];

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

      {/* Personal Portrait — rendered ONLY here on the About page */}
      <motion.div
        className="relative z-[2] mx-auto flex w-full max-w-[360px] items-center justify-center px-4 pt-24 sm:max-w-[410px] sm:pt-28 lg:absolute lg:inset-y-0 lg:right-[5vw] lg:mx-0 lg:w-[38vw] lg:max-w-[490px] lg:px-0 lg:pt-16 xl:right-[7vw]"
        style={{ y: imgY, scale: imgScale, opacity: fade }}
      >
        <motion.div
          className="relative w-full"
          style={{ rotateY: imgRotY, rotateX: imgRotX, x: imgShiftX, transformPerspective: 1200 }}
          initial={{ clipPath: 'inset(100% -25% -15% -25%)', opacity: 0 }}
          animate={{ clipPath: 'inset(-25% -25% -15% -25%)', opacity: 1 }}
          transition={{ duration: 1.5, ease: EASE, delay: 0.1 }}
        >
          {/* Ambient crimson & purple rim light halo */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-4 rounded-[2rem] border border-crimson-2/20 shadow-[0_0_120px_rgba(229,19,43,0.34),inset_0_0_80px_rgba(90,20,120,0.26)]"
          />

          {/* Framed editorial portrait with dark vignette blending */}
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.85)]">
            <img
              src={profile.portrait.src}
              srcSet={profile.portrait.srcSet}
              sizes="(max-width: 1024px) 380px, 460px"
              alt={profile.portrait.alt}
              className="h-full w-full object-cover object-top brightness-[0.94] contrast-[1.05]"
            />
            {/* Crimson-purple studio rim & dark vignette so the portrait merges into the dark atmosphere */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(82%_75%_at_50%_38%,transparent_42%,rgba(7,7,10,0.82)_100%)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_18%,rgba(229,19,43,0.24),transparent_68%),radial-gradient(55%_50%_at_12%_82%,rgba(124,58,237,0.24),transparent_70%)] mix-blend-screen"
            />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
              <div>
                <p className="text-[10px] font-bold tracking-[0.28em] text-crimson-2">B.TECH CSE · {profile.institution.toUpperCase()}</p>
                <p className="font-display text-3xl leading-none tracking-wide text-bone">{profile.displayName}</p>
              </div>
              <span className="rounded border border-white/25 bg-black/40 px-2 py-0.5 text-[10px] font-bold tracking-wider text-bone backdrop-blur">
                {profile.degreeBadge}
              </span>
            </div>
          </div>

          {/* Floating glass telemetry chips (desktop) */}
          {profile.heroChips.map((f, i) => (
            <FloatChip key={f.text} {...f} index={i} mx={chipX} my={chipY} />
          ))}
        </motion.div>
      </motion.div>

      {/* Readability gradients */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[3] hidden bg-[linear-gradient(90deg,var(--color-ink)_0%,rgba(7,7,10,0.72)_34%,transparent_58%)] lg:block" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-40 bg-gradient-to-t from-ink to-transparent" />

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
          <span className="rounded border border-white/25 px-1.5 py-px text-[10px] font-bold tracking-wider text-bone">{profile.degreeBadge}</span>
          {meta.map((m, i) => (
            <span key={m} className="flex items-center gap-3">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-smoke" />}
              {m}
            </span>
          ))}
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

type MV = ReturnType<typeof useTransform<number, number>>;

function FloatChip({
  text,
  sub,
  pos,
  depth,
  index,
  mx,
  my,
}: {
  text: string;
  sub: string;
  pos: string;
  depth: number;
  index: number;
  mx: MV;
  my: MV;
}) {
  const x = useTransform(mx, (n: number) => n * depth);
  const y = useTransform(my, (n: number) => n * depth);
  return (
    <motion.div
      className={`absolute z-10 hidden rounded-xl border border-white/15 bg-ink/85 px-4 py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl lg:block ${pos}`}
      style={{ x, y }}
      initial={{ opacity: 0, filter: 'blur(6px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.9, delay: 1.0 + index * 0.16, ease: EASE }}
    >
      <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}>
        <p className="whitespace-nowrap text-sm font-semibold text-bone">{text}</p>
        <p className="whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.2em] text-crimson-2/90">{sub}</p>
      </motion.div>
    </motion.div>
  );
}
