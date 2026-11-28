import type { MarkovClient } from './client';

export function enableScrollTracking(client: MarkovClient<any>): () => void {
  const milestones = [25, 50, 75, 90];
  let reachedMilestones = new Set<number>();
  let ticking = false;

  const calculateScroll = () => {
    try {
      if (typeof window === 'undefined' || typeof document === 'undefined') return;
      const h = document.documentElement;
      const b = document.body;
      const scrollTop = h.scrollTop || b.scrollTop;
      const scrollHeight = (h.scrollHeight || b.scrollHeight) - h.clientHeight;

      if (scrollHeight <= 0) return;
      const scrollPercent = Math.round((scrollTop / scrollHeight) * 100);

      for (const m of milestones) {
        if (scrollPercent >= m && !reachedMilestones.has(m)) {
          reachedMilestones.add(m);
          client.track('scroll_depth', {
            percent: m,
            path: window.location.pathname,
            url: window.location.href,
          });
        }
      }
    } catch {
      // Ignore scroll calculation errors
    } finally {
      ticking = false;
    }
  };

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(calculateScroll);
      ticking = true;
    }
  };

  try {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', onScroll, { passive: true });
    }
  } catch {
    // Ignore listener error
  }

  // Return reset function for SPA navigations
  return () => {
    reachedMilestones.clear();
  };
}
