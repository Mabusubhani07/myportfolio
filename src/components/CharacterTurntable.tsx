import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useFinePointer } from '../hooks/useMedia';
import { EASE } from './fx';

const NAMASTE_SRC = '/assets/character/namaste.webp';
const FOLDED_SRC = '/assets/character/folded.webp';

/**
 * Standing 3D Hero Character:
 * - Greets every visitor on Hero load with a warm "Namaste" pose + floating greeting pill.
 * - Smoothly transitions into a confident standing arms-folded pose after ~2.8 seconds.
 * - Click/tap the figure anytime to replay the Namaste greeting.
 * - Zero box frame, zero photo border, zero rotation controls.
 */
export default function CharacterTurntable() {
  const [pose, setPose] = useState<'namaste' | 'folded'>('namaste');
  const timerRef = useRef<number | null>(null);
  const fine = useFinePointer();

  // Subtle interactive 3D tilt following cursor
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 70, damping: 20 });
  const py = useSpring(my, { stiffness: 70, damping: 20 });
  const rotY = useTransform(px, [-1, 1], [-6, 6]);
  const rotX = useTransform(py, [-1, 1], [4, -4]);

  // Preload both poses immediately for instant zero-flicker morph
  useEffect(() => {
    const a = new Image();
    a.src = NAMASTE_SRC;
    const b = new Image();
    b.src = FOLDED_SRC;
  }, []);

  const triggerNamaste = useCallback(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPose('namaste');
    timerRef.current = window.setTimeout(() => {
      setPose('folded');
      timerRef.current = null;
    }, 2800);
  }, []);

  useEffect(() => {
    triggerNamaste();
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [triggerNamaste]);

  return (
    <motion.div
      className="relative flex w-full select-none flex-col items-center justify-center"
      initial={{ opacity: 0, y: 26, filter: 'blur(12px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 1.15, ease: EASE, delay: 0.1 }}
      onPointerMove={(e) => {
        if (!fine) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
        my.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={triggerNamaste}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerNamaste();
          }
        }}
        aria-label={pose === 'namaste' ? 'Mabusubhani greeting Namaste' : 'Click to greet Namaste again'}
        className="group relative flex h-[64svh] max-h-[690px] min-h-[440px] w-full max-w-[440px] cursor-pointer items-end justify-center lg:h-[84vh] lg:max-h-[780px] lg:max-w-[500px]"
        style={{ perspective: 1100 }}
      >
        {/* Atmospheric crimson & purple glow behind standing figure */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[12%] bottom-[10%] top-[8%] rounded-full bg-[radial-gradient(50%_55%_at_50%_46%,rgba(229,19,43,0.34),rgba(124,58,237,0.22)_52%,transparent_78%)] blur-2xl"
        />

        {/* Subtle glowing crimson/purple ground halo directly beneath sneakers */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-[2%] left-1/2 h-[200px] w-[260px] -translate-x-1/2 sm:h-[240px] sm:w-[310px]"
          style={{ perspective: 700 }}
        >
          <div className="h-full w-full" style={{ transform: 'rotateX(76deg)' }}>
            <svg viewBox="0 0 260 260" className="h-full w-full overflow-visible">
              <defs>
                <radialGradient id="floor-aura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#e5132b" stopOpacity="0.42" />
                  <stop offset="55%" stopColor="#7c3aed" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#07070a" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="130" cy="130" r="120" fill="url(#floor-aura)" />
              <circle cx="130" cy="130" r="98" fill="none" stroke="#ff3d5a" strokeOpacity="0.38" strokeWidth="1.2" />
              <circle cx="130" cy="130" r="74" fill="none" stroke="#b98bff" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="6 6" />
            </svg>
          </div>
        </div>

        {/* Floating "Namaste" greeting speech pill during welcome pose */}
        <AnimatePresence>
          {pose === 'namaste' && (
            <motion.div
              key="namaste-pill"
              initial={{ opacity: 0, y: 14, scale: 0.88, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, scale: 0.92, filter: 'blur(6px)' }}
              transition={{ duration: 0.55, ease: EASE }}
              className="pointer-events-none absolute right-[4%] top-[10%] z-30 flex items-center gap-2 rounded-full border border-crimson-2/45 bg-ink/90 px-4 py-2 shadow-[0_12px_40px_rgba(229,19,43,0.35)] backdrop-blur-xl sm:right-[6%] sm:top-[12%]"
            >
              <span className="text-base leading-none" aria-hidden>
                🙏
              </span>
              <span className="font-sans text-xs font-bold uppercase tracking-[0.26em] text-bone">Namaste!</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Standing 3D Character with head-locked cross-morph: Namaste -> Arms Folded */}
        <motion.div
          className="pointer-events-none relative z-10 mb-[4%] h-[93%] w-full max-w-[440px]"
          style={{ rotateY: rotY, rotateX: rotX, transformStyle: 'preserve-3d' }}
          animate={
            pose === 'namaste'
              ? { y: [0, 3, 0], scale: [1, 1.008, 1] }
              : { y: [0, -5, 0], scale: 1 }
          }
          transition={
            pose === 'namaste'
              ? { duration: 1.8, ease: 'easeInOut' }
              : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          {/* Pose 1: Namaste */}
          <motion.img
            src={NAMASTE_SRC}
            alt="Mabusubhani greeting Namaste"
            draggable={false}
            animate={{ opacity: pose === 'namaste' ? 1 : 0 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="absolute inset-0 h-full w-full object-contain object-bottom mix-blend-lighten"
          />
          {/* Pose 2: Arms Folded */}
          <motion.img
            src={FOLDED_SRC}
            alt="Mabusubhani standing with arms folded"
            draggable={false}
            animate={{ opacity: pose === 'folded' ? 1 : 0 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="absolute inset-0 h-full w-full object-contain object-bottom mix-blend-lighten"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
