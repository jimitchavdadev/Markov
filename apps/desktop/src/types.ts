export interface DesktopStatus {
  version: string;
  platform: string;
  collectorConnected: boolean;
  activeDatabase: 'sql' | 'mongo' | 'unknown';
}

export interface MarkovDesktopAPI {
  getStatus: () => Promise<DesktopStatus>;
  pingCollector: (endpoint?: string) => Promise<{ ok: boolean; status: number }>;
  getSystemInfo: () => Promise<{ platform: string; arch: string; nodeVersion: string }>;
}

declare global {
  interface Window {
    markovDesktop?: MarkovDesktopAPI;
  }
}
