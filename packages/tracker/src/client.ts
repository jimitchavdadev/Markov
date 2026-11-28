import { Pipeline } from './pipeline';
import {
  beaconTransport,
  consentGuard,
  debugLogger,
  piiScrubber,
} from './middlewares';
import { ConsentState, MarkovConfig, MarkovEvent, Middleware } from './types';

export class MarkovClient<TPlan = Record<string, Record<string, unknown>>> {
  private pipeline = new Pipeline();
  private config: MarkovConfig;
  private anonymousId: string;
  private sessionId: string;
  private consent: ConsentState = { ad_storage: true, analytics_storage: true };

  constructor(config: MarkovConfig) {
    this.config = config;
    this.anonymousId = this.getOrInitAnonymousId();
    this.sessionId = this.getOrInitSessionId();

    try {
      // Default Middleware Pipeline (Method 2)
      this.pipeline.use(consentGuard(() => this.consent));
      if (config.privacy?.scrubPii) {
        this.pipeline.use(piiScrubber());
      }
      if (config.debug) {
        this.pipeline.use(debugLogger(true));
      }
      this.pipeline.use(beaconTransport(config.endpoint));
    } catch (err) {
      if (config.debug) {
        console.warn('[Markov] Failed initializing default middlewares:', err);
      }
    }
  }

  use(middleware: Middleware): this {
    try {
      this.pipeline.use(middleware);
    } catch (err) {
      if (this.config.debug) {
        console.warn('[Markov] Failed attaching middleware:', err);
      }
    }
    return this;
  }

  setConsent(consent: Partial<ConsentState>): void {
    try {
      this.consent = { ...this.consent, ...consent };
    } catch {
      // Graceful fallback
    }
  }

  // Method 1: Type-Safe Autocomplete Event Tracker
  async track<K extends keyof TPlan>(
    eventName: K,
    properties: TPlan[K]
  ): Promise<void> {
    try {
      this.refreshSession();
      const event: MarkovEvent = {
        id: this.generateUuid(),
        siteId: this.config.siteId,
        eventName: String(eventName),
        anonymousId: this.anonymousId,
        sessionId: this.sessionId,
        timestamp: new Date().toISOString(),
        path: typeof window !== 'undefined' ? window.location.pathname : undefined,
        referrer: typeof document !== 'undefined' ? document.referrer : undefined,
        properties: (properties || {}) as Record<string, unknown>,
      };

      await this.pipeline.execute({ event });
    } catch (err) {
      if (this.config.debug) {
        console.warn('[Markov] Track call intercepted error:', err);
      }
    }
  }

  private refreshSession(): void {
    const SESSION_TIMEOUT_MS = 30 * 60 * 1000;
    try {
      if (typeof sessionStorage !== 'undefined') {
        const lastTs = parseInt(sessionStorage.getItem('__markov_session_ts') || '0', 10);
        const now = Date.now();
        if (now - lastTs > SESSION_TIMEOUT_MS) {
          this.sessionId = this.generateUuid();
          sessionStorage.setItem('__markov_session_id', this.sessionId);
        }
        sessionStorage.setItem('__markov_session_ts', String(now));
      }
    } catch {
      // In-memory fallback
    }
  }

  private getOrInitSessionId(): string {
    try {
      if (typeof sessionStorage !== 'undefined') {
        const stored = sessionStorage.getItem('__markov_session_id');
        if (stored) return stored;
        const id = this.generateUuid();
        sessionStorage.setItem('__markov_session_id', id);
        sessionStorage.setItem('__markov_session_ts', String(Date.now()));
        return id;
      }
    } catch {
      // In-memory fallback
    }
    return this.generateUuid();
  }

  private getOrInitAnonymousId(): string {
    try {
      if (typeof localStorage !== 'undefined') {
        const stored = localStorage.getItem('__markov_id');
        if (stored) return stored;
        const id = this.generateUuid();
        localStorage.setItem('__markov_id', id);
        return id;
      }
    } catch {
      // LocalStorage access denied or throwing (e.g. Safari incognito / iframe)
    }
    return this.generateUuid();
  }

  private generateUuid(): string {
    try {
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    } catch {
      return `markov_${Date.now()}_${Math.floor(Math.random() * 1000000)}`;
    }
  }
}

export function createMarkov<TPlan = Record<string, Record<string, unknown>>>(
  config: MarkovConfig
): MarkovClient<TPlan> {
  return new MarkovClient<TPlan>(config);
}
