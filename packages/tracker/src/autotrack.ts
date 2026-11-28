import type { MarkovClient } from './client';

export interface AutoTrackOptions {
  trackPageViews?: boolean;
  trackClicks?: boolean;
  trackForms?: boolean;
}

export function enableAutoTracking(
  client: MarkovClient<any>,
  options: AutoTrackOptions = {}
): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  const { trackPageViews = true, trackClicks = true, trackForms = true } = options;

  // 1. Automatic Page View Tracking (Initial + SPA pushState/popstate)
  if (trackPageViews) {
    const firePageView = () => {
      client.track('page_view', {
        title: document.title,
        url: window.location.href,
        path: window.location.pathname,
        referrer: document.referrer || undefined,
      });
    };

    // Initial page load
    if (document.readyState === 'complete') {
      firePageView();
    } else {
      window.addEventListener('load', firePageView, { once: true });
    }

    // SPA History API Listeners
    const origPushState = history.pushState;
    history.pushState = function (...args) {
      origPushState.apply(this, args);
      firePageView();
    };

    window.addEventListener('popstate', firePageView);
  }

  // 2. Automatic Clicks & Custom Data-Attribute Declarative Triggers
  if (trackClicks) {
    document.addEventListener(
      'click',
      (event) => {
        const target = (event.target as HTMLElement)?.closest('[data-markov-track], button, a');
        if (!target) return;

        const customEvent = target.getAttribute('data-markov-track');
        if (customEvent) {
          // Extract any data-markov-* attributes as event payload
          const properties: Record<string, unknown> = {};
          for (const attr of Array.from(target.attributes)) {
            if (attr.name.startsWith('data-markov-') && attr.name !== 'data-markov-track') {
              const key = attr.name.replace('data-markov-', '').replace(/-/g, '_');
              properties[key] = attr.value;
            }
          }
          client.track(customEvent, properties);
          return;
        }

        // Generic button / link click autotracking
        const tagName = target.tagName.toLowerCase();
        if (tagName === 'button' || tagName === 'a') {
          const text = target.textContent?.trim().slice(0, 60) || '';
          client.track('click', {
            element: tagName,
            text,
            id: target.id || undefined,
            href: (target as HTMLAnchorElement).href || undefined,
          });
        }
      },
      true
    );
  }

  // 3. Automatic Form Submission Tracking
  if (trackForms) {
    document.addEventListener(
      'submit',
      (event) => {
        const form = event.target as HTMLFormElement;
        if (!form) return;

        client.track('form_submit', {
          form_id: form.id || undefined,
          action: form.action || undefined,
          name: form.name || undefined,
        });
      },
      true
    );
  }
}
