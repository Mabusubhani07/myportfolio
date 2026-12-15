import type { ReactNode } from 'react';
import type { GalleryCategory, Palette, Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * Strictly preserves the original black, crimson, and purple atmospheric styling.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]"
      />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/** Motif illustrations or real first-page site preview for each Project showcase card. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  if (project.previewImage) {
    return (
      <div className={`absolute inset-0 overflow-hidden bg-ink ${className}`}>
        <img
          src={project.previewImage}
          alt={`${project.title} first page preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,10,0.42)_0%,rgba(7,7,10,0.18)_34%,rgba(7,7,10,0.78)_68%,rgba(7,7,10,0.96)_100%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-35"
          style={{
            background: `radial-gradient(80% 55% at 85% 10%, ${project.palette.via}66 0%, transparent 65%)`,
          }}
        />
      </div>
    );
  }
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.55" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />
        {project.motif === 'shield' && (
          <g transform="translate(232 40)" fill="none" stroke={a} strokeOpacity="0.85">
            <path d="M58 0 L116 22 V78 C116 120 90 146 58 160 C26 146 0 120 0 78 V22 Z" strokeWidth="2" />
            <path d="M58 16 L102 33 V78 C102 111 82 132 58 144 C34 132 14 111 14 78 V33 Z" strokeWidth="1" strokeOpacity="0.4" />
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1="30" x2={i % 2 ? 72 : 86} y1={56 + i * 14} y2={56 + i * 14} strokeWidth="3" strokeLinecap="round" strokeOpacity={0.35 + i * 0.1} />
            ))}
            <path d="M40 124 l12 12 l26 -28" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {project.motif === 'flow' && (
          <g fill="none" stroke={a}>
            <rect x="200" y="56" width="150" height="94" rx="12" strokeWidth="2" strokeOpacity="0.85" />
            <rect x="214" y="72" width="28" height="20" rx="4" strokeOpacity="0.7" />
            <line x1="214" x2="330" y1="124" y2="124" strokeWidth="3" strokeOpacity="0.4" strokeDasharray="18 8" />
            <g transform="translate(176 196)" fill={a} stroke="none">
              <circle cx="16" cy="16" r="16" fill="none" stroke={a} strokeWidth="2" />
              <path d="M34 16 h46" stroke={a} strokeWidth="2" />
              <circle cx="96" cy="16" r="16" fill="none" stroke={a} strokeWidth="2" strokeOpacity="0.8" />
              <path d="M112 8 l38 -22 M112 24 l38 22" stroke={a} strokeWidth="2" strokeOpacity="0.6" />
              <circle cx="166" cy="-18" r="10" fill={a} fillOpacity="0.8" />
              <circle cx="166" cy="50" r="10" fill="none" stroke={a} strokeWidth="2" strokeOpacity="0.5" />
            </g>
          </g>
        )}
        {project.motif === 'tenants' && (
          <g fill="none" stroke={a}>
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={196 + c * 44}
                  y={50 + r * 44}
                  width="34"
                  height="34"
                  rx="7"
                  strokeWidth="1.6"
                  strokeOpacity={0.25 + ((r + c) % 3) * 0.25}
                  fill={(r + c) % 4 === 0 ? a : 'none'}
                  fillOpacity="0.25"
                />
              )),
            )}
            <path d="M188 200 h190" strokeWidth="2" strokeOpacity="0.7" />
            <path d="M188 214 h190" strokeWidth="1" strokeOpacity="0.35" />
            <path d="M188 228 h190" strokeWidth="1" strokeOpacity="0.2" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Atmospheric geometric placeholder art for Gallery items before user images are added. */
export function GalleryArt({
  id,
  category,
  palette,
  className = '',
}: {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  palette: Palette;
  className?: string;
}) {
  const a = palette.accent;
  return (
    <PosterBackdrop palette={palette} className={className}>
      <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`gal-${id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.48" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="285" cy="110" r="120" fill={`url(#gal-${id})`} />
        {category === 'certificates' && (
          <g transform="translate(215 44)" fill="none" stroke={a}>
            <rect x="0" y="0" width="144" height="104" rx="10" strokeWidth="1.8" strokeOpacity="0.75" />
            <rect x="10" y="10" width="124" height="84" rx="6" strokeWidth="1" strokeOpacity="0.35" />
            <line x1="26" y1="36" x2="96" y2="36" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
            <line x1="26" y1="52" x2="78" y2="52" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.45" />
            <line x1="26" y1="68" x2="66" y2="68" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.3" />
            <circle cx="110" cy="68" r="14" strokeWidth="2" strokeOpacity="0.85" />
            <path d="M104 82 l-4 22 l10 -6 l10 6 l-4 -22" strokeWidth="1.6" strokeOpacity="0.75" />
          </g>
        )}
        {category === 'achievements' && (
          <g transform="translate(226 36)" fill="none" stroke={a}>
            <polygon
              points="64,6 80,44 122,48 90,76 100,118 64,96 28,118 38,76 6,48 48,44"
              strokeWidth="1.8"
              strokeOpacity="0.8"
              fill={a}
              fillOpacity="0.09"
            />
            <circle cx="64" cy="64" r="56" strokeWidth="1" strokeDasharray="4 6" strokeOpacity="0.4" />
          </g>
        )}
        {category === 'team' && (
          <g transform="translate(214 52)" fill="none" stroke={a}>
            <rect x="0" y="0" width="148" height="104" rx="12" strokeWidth="1.6" strokeOpacity="0.7" />
            <circle cx="52" cy="42" r="12" strokeWidth="1.8" strokeOpacity="0.8" />
            <circle cx="96" cy="42" r="12" strokeWidth="1.8" strokeOpacity="0.8" />
            <circle cx="74" cy="34" r="14" strokeWidth="2" strokeOpacity="0.95" />
            <path d="M28 84 c4-16 18-22 30-22" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.65" />
            <path d="M120 84 c-4-16-18-22-30-22" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.65" />
            <path d="M48 88 c6-20 46-20 52 0" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.9" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Brand mark used in the navbar and footers: MAAB Tech Studio logo. */
export function ExperienceMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 40 40" className="h-[1.75em] w-[1.75em] shrink-0" aria-hidden>
        <circle
          cx="20"
          cy="20"
          r="18.2"
          fill="none"
          stroke="#c69c72"
          strokeOpacity="0.65"
          strokeWidth="1"
          strokeDasharray="2.6 2.6"
        />
        <circle
          cx="20"
          cy="20"
          r="14.6"
          fill="none"
          stroke="#c69c72"
          strokeOpacity="0.92"
          strokeWidth="1.2"
        />
        <text
          x="20"
          y="25.2"
          textAnchor="middle"
          fill="#d7ae86"
          fontSize="16.5"
          fontStyle="italic"
          fontFamily="'Instrument Serif', Georgia, serif"
        >
          M
        </text>
      </svg>
      <span className="flex flex-col text-left leading-none">
        <span className="font-sans text-[0.66em] font-bold tracking-[0.22em] text-bone">MAAB</span>
        <span className="mt-[0.12em] font-serif text-[0.76em] italic tracking-[0.03em] text-[#d7ae86]">
          Tech Studio
        </span>
      </span>
    </span>
  );
}
