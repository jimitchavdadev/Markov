export interface MarkovEvent<TProps = Record<string, unknown>> {
  id: string;
  siteId: string;
  eventName: string;
  anonymousId?: string;
  sessionId?: string;
  timestamp: string;
  path?: string;
  referrer?: string;
  properties: TProps;
}

export interface EventContext<TProps = Record<string, unknown>> {
  event: MarkovEvent<TProps>;
  headers?: Record<string, string>;
  isDropped?: boolean;
}

export type NextFunction = () => Promise<void> | void;

export type Middleware<TProps = Record<string, unknown>> = (
  context: EventContext<TProps>,
  next: NextFunction
) => Promise<void> | void;

export interface MarkovConfig {
  siteId: string;
  endpoint: string;
  debug?: boolean;
  autoTrackPageview?: boolean;
  privacy?: {
    scrubPii?: boolean;
    respectDoNotTrack?: boolean;
  };
}

export interface ConsentState {
  ad_storage: boolean;
  analytics_storage: boolean;
  ad_user_data?: boolean;
  ad_personalization?: boolean;
}
