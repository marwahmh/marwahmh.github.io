import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Visit counting with GoatCounter (no cookies, no personal data).
 * The script tag in index.html loads GoatCounter with automatic counting switched off;
 * this hook counts each page view instead, so project pages (#/projects/...) are
 * counted separately. If the script is missing or blocked, nothing happens.
 */
type GoatCounter = { count?: (vars: { path: string; title?: string }) => void };

export function usePageViews() {
  const { pathname } = useLocation();

  useEffect(() => {
    const goatcounter = (window as unknown as { goatcounter?: GoatCounter }).goatcounter;
    goatcounter?.count?.({ path: pathname, title: document.title });
  }, [pathname]);
}
