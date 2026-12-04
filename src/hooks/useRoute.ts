import { useCallback, useEffect, useState } from 'react';
import { pages, type PageId } from '../data/portfolio';

const PATH_TO_PAGE = new Map<string, PageId>(pages.map((p) => [p.path, p.id]));
const PAGE_TO_PATH = new Map<PageId, string>(pages.map((p) => [p.id, p.path]));

export function pathToPage(pathname: string): PageId {
  const clean = pathname.replace(/\/+$/, '') || '/about';
  if (clean === '/' || clean === '/index.html') return 'about';
  return PATH_TO_PAGE.get(clean) ?? 'about';
}

export function pageToPath(page: PageId): string {
  return PAGE_TO_PATH.get(page) ?? '/about';
}

const VISITED_KEY = 'mabusubhani-visited-pages';

function readVisited(initial: PageId): Set<PageId> {
  try {
    const raw = sessionStorage.getItem(VISITED_KEY);
    const parsed = raw ? (JSON.parse(raw) as PageId[]) : [];
    return new Set<PageId>([initial, ...parsed]);
  } catch {
    return new Set<PageId>([initial]);
  }
}

export function useRoute() {
  const [page, setPage] = useState<PageId>(() => pathToPage(window.location.pathname));
  const [visited, setVisited] = useState<Set<PageId>>(() => readVisited(pathToPage(window.location.pathname)));

  const markVisited = useCallback((id: PageId) => {
    setVisited((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      try {
        sessionStorage.setItem(VISITED_KEY, JSON.stringify(Array.from(next)));
      } catch {
        /* ignore storage restrictions */
      }
      return next;
    });
  }, []);

  // Normalize bare '/' to '/about' cleanly without breaking history
  useEffect(() => {
    const targetPath = pageToPath(page);
    if (window.location.pathname === '/' || !PATH_TO_PAGE.has(window.location.pathname.replace(/\/+$/, ''))) {
      window.history.replaceState({ page }, '', targetPath);
    }
    const meta = pages.find((p) => p.id === page);
    document.title = meta ? `${meta.title} — Mabusubhani — The Experience` : 'Mabusubhani — The Experience';
    markVisited(page);
  }, [page, markVisited]);

  useEffect(() => {
    const onPop = () => {
      setPage(pathToPage(window.location.pathname));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((next: PageId) => {
    const targetPath = pageToPath(next);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page: next }, '', targetPath);
    }
    setPage(next);
  }, []);

  return { page, navigate, visited };
}
