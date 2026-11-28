import { ConsentState, EventContext, Middleware } from './types';

export function consentGuard(getConsent: () => ConsentState): Middleware {
  return (context, next) => {
    const consent = getConsent();
    if (!consent.analytics_storage) {
      context.isDropped = true;
      if (typeof console !== 'undefined') {
        console.debug('[Markov] Dropped event due to analytics_storage=denied');
      }
      return;
    }
    return next();
  };
}

export function piiScrubber(
  forbiddenKeys: string[] = ['email', 'phone', 'ssn', 'password', 'credit_card']
): Middleware {
  return (context, next) => {
    const props = context.event.properties as Record<string, unknown>;
    if (props && typeof props === 'object') {
      for (const key of Object.keys(props)) {
        if (forbiddenKeys.some((k) => key.toLowerCase().includes(k))) {
          delete props[key];
        }
      }
    }
    return next();
  };
}

export function debugLogger(verbose: boolean = false): Middleware {
  return (context, next) => {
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
  };
}

export function beaconTransport(endpoint: string): Middleware {
  return async (context) => {
    const payload = JSON.stringify({
      site_id: context.event.siteId,
      event_name: context.event.eventName,
      anonymous_id: context.event.anonymousId,
      session_id: context.event.sessionId,
      path: context.event.path,
      referrer: context.event.referrer,
      properties: context.event.properties,
    });

    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      const blob = new Blob([payload], { type: 'application/json' });
      const queued = navigator.sendBeacon(endpoint, blob);
      if (queued) return;
    }

    try {
      await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      });
    } catch (e) {
      console.warn('[Markov] Failed to deliver event:', e);
    }
  };
}
