import type { MarkovClient } from './client';
import { enableScrollTracking } from './scroll';

export interface AutoTrackOptions {
  trackPageViews?: boolean;
  trackClicks?: boolean;
  trackForms?: boolean;
  trackScroll?: boolean;
}

export function enableAutoTracking(
  client: MarkovClient<any>,
  options: AutoTrackOptions = {}
): void {
  try {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const {
      trackPageViews = true,
      trackClicks = true,
      trackForms = true,
      trackScroll = true,
    } = options;

    let resetScroll: (() => void) | null = null;
    if (trackScroll) {
      resetScroll = enableScrollTracking(client);
    }

    // 1. Automatic Page View Tracking (Initial + SPA pushState/popstate)
    if (trackPageViews) {
      const firePageView = () => {
        try {
          if (resetScroll) resetScroll();
          client.track('page_view', {
            title: document.title,
            url: window.location.href,
            path: window.location.pathname,
            referrer: document.referrer || undefined,
          });
        } catch (err) {
          console.debug('[Markov AutoTrack] PageView error:', err);
        }
      };

      if (document.readyState === 'complete') {
        firePageView();
      } else {
        window.addEventListener('load', firePageView, { once: true });
      }

      try {
        const origPushState = history.pushState;
        history.pushState = function (...args) {
          try {
            origPushState.apply(this, args);
          } finally {
            firePageView();
          }
        };
        window.addEventListener('popstate', firePageView);
      } catch {
        // History API interception error fallback
      }
    }

    // 2. Automatic Clicks & Custom Data-Attribute Declarative Triggers
    if (trackClicks) {
      document.addEventListener(
        'click',
        (event) => {
          try {
            const target = (event.target as HTMLElement)?.closest('[data-markov-track], button, a');
            if (!target) return;

            const customEvent = target.getAttribute('data-markov-track');
            if (customEvent) {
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

            const tagName = target.tagName ? target.tagName.toLowerCase() : '';
            if (tagName === 'button' || tagName === 'a') {
              const text = target.textContent ? target.textContent.trim().slice(0, 60) : '';
              const anchor = target as HTMLAnchorElement;
              const isOutbound =
                tagName === 'a' &&
                Boolean(anchor.hostname && anchor.hostname !== window.location.hostname);

              client.track('click', {
                element: tagName,
                text,
                id: target.id || undefined,
                href: anchor.href || undefined,
                outbound: isOutbound || undefined,
              });
            }
          } catch (err) {
            console.debug('[Markov AutoTrack] Click handler error:', err);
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
          try {
            const form = event.target as HTMLFormElement;
            if (!form) return;

            client.track('form_submit', {
              form_id: form.id || undefined,
              action: form.action || undefined,
              name: form.name || undefined,
            });
          } catch (err) {
            console.debug('[Markov AutoTrack] FormSubmit handler error:', err);
          }
        },
        true
      );
    }
  } catch (err) {
    console.warn('[Markov AutoTrack] Failed enabling autotracking:', err);
  }
}
