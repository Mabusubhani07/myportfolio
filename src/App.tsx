import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { viewerProfiles, type PageId, type ProfileId, type Project } from './data/portfolio';
import { SmoothScrollProvider, useSmoothScroll } from './hooks/smoothScroll';
import { useRoute } from './hooks/useRoute';
import CustomCursor from './components/CustomCursor';
import OpeningSequence from './components/OpeningSequence';
import ProfileSelector from './components/ProfileSelector';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ContinueWatching from './components/ContinueWatching';
import Scene from './components/Scene';
import About from './components/About';
import Seasons from './components/Seasons';
import Skills from './components/Skills';
import ResumeSection from './components/ResumeViewer';
import Originals from './components/Originals';
import BeyondAcademics from './components/BeyondAcademics';
import Gallery from './components/Gallery';
import Connect from './components/Connect';
import { PageBanner, PageFooter } from './components/PageChrome';
import { EASE } from './components/fx';

// Overlays are loaded on demand to keep initial load fast.
const PlayIntro = lazy(() => import('./components/PlayIntro'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));

type Stage = 'opening' | 'profiles' | 'home';

const PROFILE_STORAGE_KEY = 'mabusubhani-experience-viewer';

function readStoredProfile(): ProfileId | null {
  try {
    const v = sessionStorage.getItem(PROFILE_STORAGE_KEY);
    return viewerProfiles.some((p) => p.id === v) ? (v as ProfileId) : null;
  } catch {
    return null;
  }
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <Experience />
    </SmoothScrollProvider>
  );
}

function Experience() {
  const stored = readStoredProfile();
  const { page, navigate, visited } = useRoute();
  const [stage, setStage] = useState<Stage>(stored ? 'home' : 'opening');
  const [profileId, setProfileId] = useState<ProfileId>(stored ?? 'mabusubhani');
  const [playing, setPlaying] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const { scrollTo, lock, unlock } = useSmoothScroll();

  useEffect(() => {
    if (stage === 'home') return;
    lock();
    return unlock;
  }, [stage, lock, unlock]);

  const handleNavigate = useCallback(
    (next: PageId) => {
      if (next === page) {
        scrollTo(0, { offset: 0 });
        return;
      }
      navigate(next);
      scrollTo(0, { offset: 0, immediate: true });
      window.scrollTo(0, 0);
    },
    [page, navigate, scrollTo],
  );

  const pickProfile = useCallback(
    (id: ProfileId) => {
      const selected = viewerProfiles.find((v) => v.id === id) ?? viewerProfiles[0];
      setProfileId(id);
      try {
        sessionStorage.setItem(PROFILE_STORAGE_KEY, id);
      } catch {
        /* storage unavailable */
      }
      navigate(selected.startPage);
      window.scrollTo(0, 0);
      scrollTo(0, { offset: 0, immediate: true });

      if (stage !== 'home') {
        setStage('home');
      } else {
        setToast(`Viewing as ${selected.name} — ${selected.blurb.toLowerCase()}`);
      }
    },
    [stage, navigate, scrollTo],
  );

  const replayOpening = useCallback(() => {
    setPlaying(false);
    setProject(null);
    setResumeOpen(false);
    setStage('opening');
  }, []);

  // Scroll cleanly to top on browser back/forward route changes
  useEffect(() => {
    scrollTo(0, { offset: 0, immediate: true });
    window.scrollTo(0, 0);
  }, [page, scrollTo]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3400);
    return () => clearTimeout(t);
  }, [toast]);

  const closeIntro = useCallback(() => setPlaying(false), []);
  const closeProject = useCallback(() => setProject(null), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  const viewerOrder = (viewerProfiles.find((p) => p.id === profileId) ?? viewerProfiles[0]).order;

  return (
    <LayoutGroup>
      <div className="grain" aria-hidden />
      <CustomCursor />

      <AnimatePresence>
        {stage === 'opening' && <OpeningSequence key="opening" onDone={() => setStage('profiles')} />}
        {stage === 'profiles' && <ProfileSelector key="profiles" onPick={pickProfile} />}
      </AnimatePresence>

      {stage === 'home' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.85, ease: EASE }}>
          <Navbar
            currentPage={page}
            profileId={profileId}
            onNavigate={handleNavigate}
            onSwitchProfile={pickProfile}
            onReplay={replayOpening}
          />

          <AnimatePresence mode="wait">
            <motion.main
              key={page}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              {page === 'about' && (
                <>
                  <Hero onPlay={() => setPlaying(true)} onNavigate={handleNavigate} />
                  <ContinueWatching currentPage={page} order={viewerOrder} visited={visited} onNavigate={handleNavigate} />
                  <Scene id="about-scene" className="!py-0 sm:!py-0">
                    <About onNavigate={handleNavigate} />
                  </Scene>
                  <PageFooter currentPage={page} onNavigate={handleNavigate} onReplay={replayOpening} />
                </>
              )}

              {page === 'journey' && (
                <div className="relative">
                  {/* Full-page softly blended MAHE Bengaluru atmospheric campus backdrop */}
                  <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
                    <img
                      src="/assets/mahe-bengaluru.webp"
                      alt=""
                      className="h-full w-full object-cover object-center opacity-[0.18] grayscale contrast-[1.15] brightness-[0.68]"
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(75%_65%_at_75%_30%,rgba(229,19,43,0.22),transparent_70%),radial-gradient(65%_65%_at_18%_82%,rgba(90,20,120,0.26),transparent_72%)] mix-blend-color" />
                    <div className="absolute inset-0 bg-[radial-gradient(85%_80%_at_50%_45%,rgba(7,7,10,0.38)_0%,rgba(7,7,10,0.88)_100%)]" />
                  </div>

                  <div className="relative z-10">
                    <PageBanner
                      kicker="02 · Academics & Technical Stack"
                      title="Academic & Technical Journey"
                      subtitle="B.Tech Computer Science and Engineering at MAHE Bengaluru — academic progression, technical skill universe, and engineering hackathons."
                    />
                    <Scene id="journey-seasons" className="!py-0 sm:!py-0">
                      <Seasons />
                    </Scene>
                    <Scene id="journey-skills" className="!py-0 sm:!py-0">
                      <Skills />
                    </Scene>
                    <Scene id="journey-dossier" className="!py-0 sm:!py-0">
                      <ResumeSection onView={() => setResumeOpen(true)} />
                    </Scene>
                    <PageFooter currentPage={page} onNavigate={handleNavigate} onReplay={replayOpening} />
                  </div>
                </div>
              )}

              {page === 'projects' && (
                <>
                  <Originals onOpen={setProject} />
                  <PageFooter currentPage={page} onNavigate={handleNavigate} onReplay={replayOpening} />
                </>
              )}

              {page === 'beyond-academics' && (
                <>
                  <BeyondAcademics onNavigate={handleNavigate} />
                  <PageFooter currentPage={page} onNavigate={handleNavigate} onReplay={replayOpening} />
                </>
              )}

              {page === 'gallery' && (
                <>
                  <Gallery />
                  <PageFooter currentPage={page} onNavigate={handleNavigate} onReplay={replayOpening} />
                </>
              )}

              {page === 'connect' && <Connect onReplay={replayOpening} onNavigate={handleNavigate} onToast={setToast} />}
            </motion.main>
          </AnimatePresence>
        </motion.div>
      )}

      <Suspense fallback={null}>
        <AnimatePresence>{playing && <PlayIntro key="intro" onClose={closeIntro} />}</AnimatePresence>
        <AnimatePresence>{project && <ProjectModal key="project" project={project} onClose={closeProject} onSwitch={setProject} />}</AnimatePresence>
        <AnimatePresence>{resumeOpen && <ResumeModal key="resume" onClose={closeResume} />}</AnimatePresence>
      </Suspense>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            className="glass fixed bottom-6 left-1/2 z-[150] w-[min(92vw,440px)] -translate-x-1/2 rounded-xl px-5 py-3 text-center text-sm text-bone"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
