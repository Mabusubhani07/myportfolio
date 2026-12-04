import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { pages, viewerProfiles, type PageId, type ProfileId } from '../data/portfolio';
import { ExperienceMark } from './Poster';
import { ProfileAvatar } from './ProfileSelector';
import { EASE } from './fx';

export default function Navbar({
  currentPage,
  profileId,
  onNavigate,
  onSwitchProfile,
  onReplay,
}: {
  currentPage: PageId;
  profileId: ProfileId;
  onNavigate: (page: PageId) => void;
  onSwitchProfile: (id: ProfileId) => void;
  onReplay: () => void;
}) {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    const delta = y - prev;
    setSolid(y > 40);
    if (y <= 120 || menu || mobileNav) {
      setHidden(false);
    } else if (delta > 8 && y > 400) {
      setHidden(true);
    } else if (delta < -8) {
      setHidden(false);
    }
  });

  useEffect(() => {
    setMobileNav(false);
  }, [currentPage]);

  useEffect(() => {
    if (!menu) return;
    const close = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenu(false);
    };
    window.addEventListener('pointerdown', close);
    return () => window.removeEventListener('pointerdown', close);
  }, [menu]);

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, id: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileNav(false);
    onNavigate(id);
  };

  const currentViewer = viewerProfiles.find((p) => p.id === profileId) ?? viewerProfiles[0];

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-[60]"
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <div
        className={`gutter flex h-16 items-center justify-between gap-4 transition-[background,backdrop-filter] duration-500 md:h-[72px] ${
          solid || mobileNav ? 'bg-ink/85 backdrop-blur-xl' : 'bg-gradient-to-b from-black/85 to-transparent'
        }`}
      >
        <div className="flex min-w-0 items-center gap-5 xl:gap-7">
          <a
            href="/about"
            onClick={(e) => handleLink(e, 'about')}
            className="shrink-0 text-[20px] sm:text-[22px]"
            aria-label="Mabusubhani — The Experience (About)"
          >
            <ExperienceMark />
          </a>
          <nav className="hidden items-center gap-2 lg:flex xl:gap-2.5" aria-label="Primary pages">
            {pages.map((p) => (
              <NavLink
                key={p.id}
                href={p.path}
                label={p.title}
                shortLabel={p.shortNav}
                active={currentPage === p.id}
                onClick={(e) => handleLink(e, p.id)}
              />
            ))}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onReplay}
            className="hidden rounded-full border border-white/15 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-mist transition hover:border-white/40 hover:text-bone sm:inline-flex sm:items-center sm:gap-1.5"
          >
            INTRO
          </button>

          {/* Viewer profile switcher */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenu((m) => !m)}
              aria-haspopup="menu"
              aria-expanded={menu}
              aria-label={`Viewing as ${currentViewer.name}. Switch viewer profile`}
              className="flex items-center gap-2 rounded-md p-1"
            >
              <ProfileAvatar id={profileId} size="sm" />
              <motion.span animate={{ rotate: menu ? 180 : 0 }} className="text-[10px] text-mist">
                ▼
              </motion.span>
            </button>
            <AnimatePresence>
              {menu && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="absolute right-0 top-12 w-64 origin-top-right rounded-xl border border-white/10 bg-ink-2/95 p-2 shadow-2xl backdrop-blur-xl"
                >
                  <p className="px-3 pb-2 pt-1 text-[10px] font-semibold tracking-[0.24em] text-smoke">WHO&apos;S VIEWING?</p>
                  {viewerProfiles.map((p) => (
                    <button
                      key={p.id}
                      role="menuitem"
                      type="button"
                      onClick={() => {
                        onSwitchProfile(p.id);
                        setMenu(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition hover:bg-white/5 ${
                        p.id === profileId ? 'bg-white/[0.06]' : ''
                      }`}
                    >
                      <ProfileAvatar id={p.id} size="sm" />
                      <span>
                        <span className="block text-sm text-bone">{p.name}</span>
                        <span className="block text-[11px] text-smoke">{p.blurb}</span>
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label={mobileNav ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileNav}
            onClick={() => setMobileNav((v) => !v)}
          >
            <motion.span className="block h-0.5 w-5 bg-bone" animate={{ rotate: mobileNav ? 45 : 0, y: mobileNav ? 4 : 0 }} />
            <motion.span className="block h-0.5 w-5 bg-bone" animate={{ rotate: mobileNav ? -45 : 0, y: mobileNav ? -4 : 0 }} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileNav && (
          <motion.nav
            aria-label="Mobile pages"
            className="gutter border-b border-white/10 bg-ink/95 pb-6 pt-2 backdrop-blur-xl lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {pages.map((p, i) => (
              <motion.a
                key={p.id}
                href={p.path}
                onClick={(e) => handleLink(e, p.id)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.045 * i }}
                className={`flex items-baseline justify-between py-3 text-left font-display text-3xl tracking-wide ${
                  currentPage === p.id ? 'text-crimson-2' : 'text-bone'
                }`}
              >
                <span>{p.title}</span>
                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-smoke">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </motion.a>
            ))}
            <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileNav(false);
                  onReplay();
                }}
                className="rounded-full border border-white/20 px-4 py-2 text-[11px] font-semibold tracking-[0.2em] text-mist transition hover:border-bone hover:text-bone"
              >
                REPLAY INTRO
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function NavLink({
  href,
  label,
  shortLabel,
  active,
  onClick,
}: {
  href: string;
  label: string;
  shortLabel: string;
  active: boolean;
  onClick: (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`relative whitespace-nowrap rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition duration-300 ${
        active
          ? 'border-crimson-2/70 text-bone shadow-[0_0_22px_rgba(229,19,43,0.28)]'
          : 'border-white/12 bg-white/[0.03] text-mist hover:border-white/30 hover:bg-white/[0.08] hover:text-bone'
      }`}
    >
      {active && (
        <motion.span
          layoutId="nav-active-box"
          className="absolute inset-0 -z-10 rounded-lg bg-[linear-gradient(135deg,rgba(229,19,43,0.22),rgba(124,58,237,0.16))]"
          transition={{ duration: 0.4, ease: EASE }}
        />
      )}
      <span className="relative hidden xl:inline">{label}</span>
      <span className="relative xl:hidden">{shortLabel}</span>
    </a>
  );
}
