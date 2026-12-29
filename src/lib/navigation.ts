import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * Section links and scroll restoration for the HashRouter setup.
 *
 * The hash is used by the router, so plain "#projects" anchors cannot work from a
 * project page. Section links instead go to "/" with { section } in the route state,
 * and Home scrolls to that section once it has rendered.
 */
export type HomeState = { section?: string; restore?: boolean } | null;

const HOME_SCROLL_KEY = 'home-scroll-y';

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  return true;
}

export function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

/** Remembers the home page scroll position and restores it on Back or "Back to projects". */
export function useHomeScroll() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const state = location.state as HomeState;

  useEffect(() => {
    const saved = Number(sessionStorage.getItem(HOME_SCROLL_KEY) ?? '');
    if (state?.section) {
      requestAnimationFrame(() => scrollToSection(state.section!));
    } else if ((state?.restore || navigationType === 'POP') && saved > 0) {
      requestAnimationFrame(() => window.scrollTo({ top: saved, behavior: 'instant' }));
    } else if (state?.restore) {
      requestAnimationFrame(() => scrollToSection('projects'));
    }

    // Only save while the home sections are on the page: when a project page replaces
    // them, the browser clamps the scroll position to the shorter page.
    const save = () => {
      if (document.getElementById('projects')) sessionStorage.setItem(HOME_SCROLL_KEY, String(window.scrollY));
    };
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
    // Run once per visit to the home page, not on filter changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key]);
}
