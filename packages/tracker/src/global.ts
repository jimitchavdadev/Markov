import { createMarkov, MarkovClient } from './client';
import { enableAutoTracking } from './autotrack';
import { MarkovConfig } from './types';

declare global {
  interface Window {
    Markov?: MarkovClient<any> & {
      init?: (config: MarkovConfig & { autoTrack?: boolean }) => MarkovClient<any>;
    };
  }
}

function autoInit(): void {
  try {
    if (typeof document === 'undefined') return;

    const script =
      (document.currentScript as HTMLScriptElement) ||
      document.querySelector('script[data-site-id]');

    if (script) {
      const siteId = script.getAttribute('data-site-id') || 'default-site';
      const endpoint = script.getAttribute('data-endpoint') || 'http://localhost:8080';
      const autoTrack = script.getAttribute('data-auto-track') !== 'false';

      const client = createMarkov({
        siteId,
        endpoint,
        privacy: { scrubPii: true },
      });

      if (autoTrack) {
        enableAutoTracking(client);
      }

      window.Markov = client;
    }
  } catch (err) {
    console.warn('[Markov] Auto-initialization error intercepted:', err);
  }
}

// Global initialization helper
if (typeof window !== 'undefined') {
  try {
    window.Markov = window.Markov || ({} as any);
    window.Markov.init = (config) => {
      try {
        const client = createMarkov(config);
        if (config.autoTrack !== false) {
          enableAutoTracking(client);
        }
        window.Markov = client;
        return client;
      } catch (err) {
        console.warn('[Markov] Failed in manual init:', err);
        return {} as any;
      }
    };

    autoInit();
  } catch (err) {
    console.warn('[Markov] Window attachment error:', err);
  }
}

export * from './index';
export * from './autotrack';
