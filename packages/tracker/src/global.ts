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
  if (typeof document === 'undefined') return;

  // Inspect drop-in <script src="..." data-site-id="..." data-auto-track="true">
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
}

// Global initialization helper
if (typeof window !== 'undefined') {
  window.Markov = window.Markov || ({} as any);
  window.Markov.init = (config) => {
    const client = createMarkov(config);
    if (config.autoTrack !== false) {
      enableAutoTracking(client);
    }
    window.Markov = client;
    return client;
  };

  autoInit();
}

export * from './index';
export * from './autotrack';
