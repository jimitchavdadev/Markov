import { ConsentState, Middleware } from './types';
import { enqueueOffline, setupOfflineFlush } from './offline-queue';

export function consentGuard(getConsent: () => ConsentState): Middleware {
  return (context, next) => {
    try {
      const consent = getConsent();
      if (!consent.analytics_storage) {
        context.isDropped = true;
        if (typeof console !== 'undefined') {
          console.debug('[Markov] Dropped event due to analytics_storage=denied');
        }
        return;
      }

      if (!context.event.properties) {
        context.event.properties = {};
      }
      (context.event.properties as Record<string, unknown>).consent = {
        ad_storage: Boolean(consent.ad_storage),
        ad_user_data: Boolean(consent.ad_user_data ?? consent.ad_storage),
        ad_personalization: Boolean(consent.ad_personalization ?? consent.ad_storage),
        analytics_storage: true,
      };
    } catch {
      // Fallback: don't drop on consent check error
    }
    return next();
  };
}

export function piiScrubber(
  forbiddenKeys: string[] = ['email', 'phone', 'ssn', 'password', 'credit_card']
): Middleware {
  return (context, next) => {
    try {
      const props = context.event.properties as Record<string, unknown>;
      if (props && typeof props === 'object') {
        for (const key of Object.keys(props)) {
          if (forbiddenKeys.some((k) => key.toLowerCase().includes(k))) {
            delete props[key];
          }
        }
      }
    } catch {
      // Ignore scrubber errors
    }
    return next();
  };
}

export function debugLogger(verbose: boolean = false): Middleware {
  return (context, next) => {
    try {
      const start = performance.now();
      console.group(`⚡ [Markov Event] ${context.event.eventName}`);
      console.log('Payload:', context.event);
      const result = next();
      const elapsed = (performance.now() - start).toFixed(2);
      if (verbose) {
        console.log(`Pipeline duration: ${elapsed}ms`);
      }
      console.groupEnd();
      return result;
    } catch {
      return next();
    }
  };
}

export function beaconTransport(endpoint: string): Middleware {
  setupOfflineFlush(endpoint);

  return async (context) => {
    let payload = '';
    try {
      payload = JSON.stringify({
        site_id: context.event.siteId,
        event_name: context.event.eventName,
        anonymous_id: context.event.anonymousId,
        session_id: context.event.sessionId,
        path: context.event.path,
        referrer: context.event.referrer,
        properties: context.event.properties || {},
      });
    } catch (e) {
      console.warn('[Markov] Serialization error in beacon transport:', e);
      return;
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      enqueueOffline(payload);
      return;
    }

    try {
      if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
        const blob = new Blob([payload], { type: 'application/json' });
        if (navigator.sendBeacon(endpoint, blob)) {
          return;
        }
      }
    } catch {
      // Fallback
    }

    try {
      await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      });
    } catch (e) {
      enqueueOffline(payload);
      console.warn('[Markov] Failed delivering event, queued offline:', e);
    }
  };
}
