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
    const send = () => {
      const goatcounter = (window as unknown as { goatcounter?: GoatCounter }).goatcounter;
      if (!goatcounter?.count) return false;
      goatcounter.count({ path: pathname, title: document.title });
      return true;
    };
    if (send()) return;
    // The script loads asynchronously: count this view once it is ready.
    const script = document.getElementById('goatcounter');
    const onLoad = () => send();
    script?.addEventListener('load', onLoad, { once: true });
    return () => script?.removeEventListener('load', onLoad);
  }, [pathname]);
}
