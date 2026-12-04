import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useMedia';
import { EASE, Magnetic, Particles } from './fx';

/**
 * Opening entrance sequence:
 * black → MABUSUBHANI → PORTFOLIO → atmospheric halo reveal → tagline → ENTER PORTFOLIO
 * (Personal portrait stays strictly on the About page.)
 */
const TIMELINE = [
  { at: 250, beat: 1 }, // MABUSUBHANI
  { at: 1050, beat: 2 }, // PORTFOLIO
  { at: 1850, beat: 3 }, // atmospheric halo reveal
  { at: 2600, beat: 4 }, // tagline
  { at: 3250, beat: 5 }, // enter button + letterbox open
];

export default function OpeningSequence({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotionPref();
  const [beat, setBeat] = useState(reduced ? 5 : 0);

  useEffect(() => {
    if (reduced) return;
    const timers = TIMELINE.map(({ at, beat: b }) => window.setTimeout(() => setBeat(b), at));
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') onDone();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[120] overflow-hidden bg-black"
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(12px)' }}
      transition={{ duration: 0.9, ease: EASE }}
      role="dialog"
      aria-label="Opening entrance"
    >
      {/* letterbox bars */}
      <motion.div
        className="absolute inset-x-0 top-0 z-30 h-[7vh] bg-black"
        initial={{ y: 0 }}
        animate={{ y: beat >= 5 ? '-100%' : 0 }}
        transition={{ duration: 1.2, ease: EASE }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 z-30 h-[7vh] bg-black"
        initial={{ y: 0 }}
        animate={{ y: beat >= 5 ? '100%' : 0 }}
        transition={{ duration: 1.2, ease: EASE }}
      />

      {/* crimson & purple atmospheric lighting */}
      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 52%, rgba(229,19,43,0.28), transparent 70%), radial-gradient(50% 45% at 24% 80%, rgba(90,20,120,0.26), transparent 72%)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: beat >= 1 ? [0, 0.9, 0.55, 1] : 0 }}
        transition={{ duration: 1.3 }}
      />
      <Particles count={42} className="z-[1]" />
      <div aria-hidden className="absolute inset-0 z-[1] overflow-hidden">
        <span className="light-streak left-[22%] top-[28%] w-[55vw]" style={{ animationDelay: '0.8s' }} />
        <span className="light-streak left-[35%] top-[68%] w-[45vw]" style={{ animationDelay: '2.9s' }} />
      </div>

      {/* atmospheric monogram halo */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
        initial={{ opacity: 0, scale: 1.18, filter: 'blur(20px)' }}
        animate={beat >= 3 ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
        transition={{ duration: 1.4, ease: EASE }}
      >
        <div className="relative flex h-[48vh] w-[48vh] max-h-[460px] max-w-[460px] items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-crimson-2/20 shadow-[0_0_120px_rgba(229,19,43,0.34),inset_0_0_90px_rgba(124,58,237,0.22)]" />
          <div className="absolute inset-6 rounded-full border border-white/[0.06]" />
          <span className="select-none font-display text-[clamp(12rem,32vw,22rem)] leading-none text-white/[0.045]">M</span>
        </div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 z-[1] bg-[radial-gradient(70%_60%_at_50%_45%,transparent_28%,rgba(0,0,0,0.88)_100%)]" />

      {/* title: MABUSUBHANI PORTFOLIO */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
        <motion.h1
          className="whitespace-nowrap font-display leading-[0.84] text-bone drop-shadow-[0_8px_40px_rgba(0,0,0,0.85)]"
          style={{ fontSize: 'clamp(2.8rem, 12.2vw, 11.2rem)' }}
          initial={{ opacity: 0, scale: 1.24, filter: 'blur(20px)', letterSpacing: '0.36em' }}
          animate={beat >= 1 ? { opacity: 1, scale: 1, filter: 'blur(0px)', letterSpacing: '0.04em', y: beat >= 3 ? '-10vh' : 0 } : {}}
          transition={{ duration: 1.2, ease: EASE }}
        >
          {profile.brandPrimary}
        </motion.h1>
        <motion.p
          className="mt-2 font-sans text-xs font-bold text-crimson-2 [text-shadow:0_2px_20px_rgba(0,0,0,0.9)] sm:text-lg"
          initial={{ opacity: 0, letterSpacing: '1.2em' }}
          animate={beat >= 2 ? { opacity: 1, letterSpacing: '0.62em', y: beat >= 3 ? '-10vh' : 0 } : {}}
          transition={{ duration: 1.0, ease: EASE }}
        >
          PORTFOLIO
        </motion.p>
      </div>

      {/* tagline + enter */}
      <div className="absolute inset-x-0 bottom-[8vh] z-20 flex flex-col items-center gap-5 px-4 text-center">
        <motion.p
          className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-bone/90 sm:text-sm sm:tracking-[0.38em]"
          initial={{ opacity: 0, y: 14 }}
          animate={beat >= 4 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {profile.tagline.join('  •  ')}
        </motion.p>
        <motion.div
          className="flex flex-col items-center gap-3"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={beat >= 5 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <Magnetic>
            <button
              type="button"
              data-cursor="play"
              onClick={onDone}
              tabIndex={beat >= 5 ? 0 : -1}
              className="group flex items-center gap-3 rounded-full bg-bone px-9 py-4 font-sans text-sm font-bold tracking-[0.16em] text-ink shadow-[0_0_60px_rgba(229,19,43,0.45)] transition hover:bg-white"
            >
              ENTER PORTFOLIO <span className="text-base transition-transform group-hover:translate-x-1">→</span>
            </button>
          </Magnetic>
          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.26em] text-smoke sm:block">
            Press Enter to continue
          </span>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={onDone}
        className="absolute right-4 top-[calc(7vh+12px)] z-40 rounded-full border border-white/20 px-4 py-2 font-sans text-[11px] font-semibold tracking-[0.2em] text-mist transition hover:border-white/60 hover:text-bone"
      >
        SKIP
      </button>
    </motion.div>
  );
}
