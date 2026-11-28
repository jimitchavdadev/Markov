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
  private consent: ConsentState = { ad_storage: true, analytics_storage: true };

  constructor(config: MarkovConfig) {
    this.config = config;
    this.anonymousId = this.getOrInitAnonymousId();

    // Default Middleware Pipeline (Method 2)
    this.pipeline.use(consentGuard(() => this.consent));
    if (config.privacy?.scrubPii) {
      this.pipeline.use(piiScrubber());
    }
    if (config.debug) {
      this.pipeline.use(debugLogger(true));
    }
    this.pipeline.use(beaconTransport(config.endpoint));
  }

  use(middleware: Middleware): this {
    this.pipeline.use(middleware);
    return this;
  }

  setConsent(consent: Partial<ConsentState>): void {
    this.consent = { ...this.consent, ...consent };
  }

  // Method 1: Type-Safe Autocomplete Event Tracker
  async track<K extends keyof TPlan>(
    eventName: K,
    properties: TPlan[K]
  ): Promise<void> {
    const event: MarkovEvent = {
      id: this.generateUuid(),
      siteId: this.config.siteId,
      eventName: String(eventName),
      anonymousId: this.anonymousId,
      timestamp: new Date().toISOString(),
      path: typeof window !== 'undefined' ? window.location.pathname : undefined,
      referrer: typeof document !== 'undefined' ? document.referrer : undefined,
      properties: properties as Record<string, unknown>,
    };

    await this.pipeline.execute({ event });
  }

  private getOrInitAnonymousId(): string {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem('__markov_id');
      if (stored) return stored;
      const id = this.generateUuid();
      localStorage.setItem('__markov_id', id);
      return id;
    }
    return this.generateUuid();
  }

  private generateUuid(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
}

export function createMarkov<TPlan = Record<string, Record<string, unknown>>>(
  config: MarkovConfig
): MarkovClient<TPlan> {
  return new MarkovClient<TPlan>(config);
}
