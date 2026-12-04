import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { motion } from 'framer-motion';
import { EASE } from './fx';

const ANGLES = [
  '/assets/character/angle-0.webp',
  '/assets/character/angle-1.webp',
  '/assets/character/angle-2.webp',
  '/assets/character/angle-3.webp',
  '/assets/character/angle-4.webp',
  '/assets/character/angle-5.webp',
  '/assets/character/angle-6.webp',
  '/assets/character/angle-7.webp',
];

const COUNT = ANGLES.length;
const STEP = 360 / COUNT; // 45° per angle

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

/**
 * Interactive 360° standing 3D character turntable.
 * - Drag horizontally (mouse or touch) to freely rotate 360° with smooth momentum.
 * - Stands freely on a glowing crimson/purple 3D perspective holographic pedestal.
 * - Zero box frame, zero photo border, zero title badge.
 */
export default function CharacterTurntable() {
  const [angle, setAngle] = useState(0); // degrees [0..360)
  const [dragging, setDragging] = useState(false);
  const [autoSpin, setAutoSpin] = useState(true);

  const angleRef = useRef(0);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const velocityRef = useRef(0);
  const autoSpinRef = useRef(true);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  // Preload all 8 angles immediately so 360° rotation is instant and flicker-free
  useEffect(() => {
    ANGLES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Animation loop for drag momentum inertia + gentle idle auto-rotation
  useEffect(() => {
    let raf = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      if (!draggingRef.current) {
        if (Math.abs(velocityRef.current) > 0.04) {
          angleRef.current = mod(angleRef.current + velocityRef.current * (dt / 16.67), 360);
          velocityRef.current *= Math.pow(0.92, dt / 16.67);
          setAngle(angleRef.current);
        } else {
          velocityRef.current = 0;
          if (autoSpinRef.current) {
            // Smooth gentle turntable rotation (~18 deg/sec)
            angleRef.current = mod(angleRef.current + 0.018 * dt, 360);
            setAngle(angleRef.current);
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onPointerDown = (e: RPointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    setDragging(true);
    setAutoSpin(false);
    lastXRef.current = e.clientX;
    velocityRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    // Dragging right turns character clockwise so front follows pointer naturally
    const delta = dx * 0.65;
    velocityRef.current = delta;
    angleRef.current = mod(angleRef.current + delta, 360);
    setAngle(angleRef.current);
  };

  const endDrag = (e: RPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };

  const nudge = (deg: number) => {
    setAutoSpin(false);
    velocityRef.current = deg / 8;
  };

  // Compute nearest two adjacent frames for smooth cross-dissolve + micro-yaw
  const exactIndex = mod(angle, 360) / STEP;
  const idxA = Math.floor(exactIndex) % COUNT;
  const idxB = (idxA + 1) % COUNT;
  const frac = exactIndex - Math.floor(exactIndex);

  // Subtle 3D perspective yaw within each 45° slice so rotation feels continuous
  const microYawA = frac * 11;
  const microYawB = (frac - 1) * 11;

  return (
    <motion.div
      className="relative flex w-full select-none flex-col items-center justify-center"
      initial={{ opacity: 0, y: 28, filter: 'blur(12px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 1.2, ease: EASE, delay: 0.1 }}
    >
      {/* Interactive 360° Drag Zone */}
      <div
        role="slider"
        aria-label="Rotate 3D standing model of Mabusubhani 360 degrees"
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={Math.round(angle)}
        tabIndex={0}
        data-cursor="drag"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') nudge(45);
          if (e.key === 'ArrowLeft') nudge(-45);
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`relative flex h-[62svh] max-h-[680px] min-h-[430px] w-full max-w-[440px] touch-pan-y items-end justify-center lg:h-[82vh] lg:max-h-[760px] lg:max-w-[500px] ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ perspective: 1100 }}
      >
        {/* Atmospheric crimson & purple vertical aura behind the standing figure */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[12%] bottom-[12%] top-[8%] rounded-full bg-[radial-gradient(50%_55%_at_50%_46%,rgba(229,19,43,0.34),rgba(124,58,237,0.22)_52%,transparent_78%)] blur-2xl"
        />

        {/* 3D Perspective Rotating Holographic Floor Pedestal directly beneath sneakers */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-[2%] left-1/2 h-[220px] w-[260px] -translate-x-1/2 sm:h-[260px] sm:w-[320px]"
          style={{ perspective: 700 }}
        >
          <div
            className="h-full w-full"
            style={{
              transform: `rotateX(75deg) rotateZ(${angle}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            <svg viewBox="0 0 260 260" className="h-full w-full overflow-visible">
              <defs>
                <radialGradient id="pedestal-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#e5132b" stopOpacity="0.45" />
                  <stop offset="55%" stopColor="#7c3aed" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#07070a" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="130" cy="130" r="122" fill="url(#pedestal-glow)" />
              <circle cx="130" cy="130" r="112" fill="none" stroke="#ff3d5a" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="8 6" />
              <circle cx="130" cy="130" r="90" fill="none" stroke="#b98bff" strokeOpacity="0.45" strokeWidth="1.2" />
              <circle cx="130" cy="130" r="64" fill="none" stroke="#f4f1ec" strokeOpacity="0.16" strokeWidth="1" />
              {/* Compass ticks that visually rotate as you spin the character */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1="130"
                  y1="12"
                  x2="130"
                  y2={deg % 90 === 0 ? '26' : '20'}
                  stroke={deg === 0 ? '#ff3d5a' : '#f4f1ec'}
                  strokeOpacity={deg === 0 ? 0.95 : 0.45}
                  strokeWidth={deg % 90 === 0 ? '2.5' : '1.4'}
                  transform={`rotate(${deg} 130 130)`}
                />
              ))}
            </svg>
          </div>
        </div>

        {/* Standing 3D Character — 8-angle smooth cross-blend, pure black melts seamlessly via mix-blend-lighten */}
        <div className="pointer-events-none relative z-10 mb-[4%] h-[92%] w-full max-w-[430px]">
          {/* Primary angle frame */}
          <img
            src={ANGLES[idxA]}
            alt="Standing 3D model of Mabusubhani"
            draggable={false}
            className="absolute inset-0 h-full w-full object-contain object-bottom mix-blend-lighten will-change-transform"
            style={{
              opacity: Math.cos((frac * Math.PI) / 2) ** 0.75,
              transform: `rotateY(${microYawA}deg)`,
            }}
          />
          {/* Adjacent blended angle frame */}
          {frac > 0.01 && (
            <img
              src={ANGLES[idxB]}
              alt=""
              aria-hidden
              draggable={false}
              className="absolute inset-0 h-full w-full object-contain object-bottom mix-blend-lighten will-change-transform"
              style={{
                opacity: Math.sin((frac * Math.PI) / 2) ** 0.75,
                transform: `rotateY(${microYawB}deg)`,
              }}
            />
          )}
        </div>
      </div>

      {/* Subtle interactive 360° turntable control bar */}
      <div className="relative z-20 -mt-2 flex items-center gap-2 rounded-full border border-white/10 bg-ink/80 px-3 py-1.5 backdrop-blur-md">
        <button
          type="button"
          onClick={() => nudge(-45)}
          aria-label="Rotate left"
          className="flex h-7 w-7 items-center justify-center rounded-full text-sm text-mist transition hover:bg-white/10 hover:text-bone"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => setAutoSpin((v) => !v)}
          className="flex items-center gap-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.24em] text-mist transition hover:text-bone"
          title={autoSpin ? 'Pause rotation' : 'Resume 360° rotation'}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${autoSpin ? 'animate-pulse bg-crimson-2' : 'bg-smoke'}`} />
          <span>DRAG 360°</span>
        </button>
        <button
          type="button"
          onClick={() => nudge(45)}
          aria-label="Rotate right"
          className="flex h-7 w-7 items-center justify-center rounded-full text-sm text-mist transition hover:bg-white/10 hover:text-bone"
        >
          ›
        </button>
      </div>
    </motion.div>
  );
}
