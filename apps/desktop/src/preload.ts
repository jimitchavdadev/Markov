import { contextBridge, ipcRenderer } from 'electron';
import { DesktopStatus, MarkovDesktopAPI } from './types';

const api: MarkovDesktopAPI = {
  getStatus: async (): Promise<DesktopStatus> => {
    try {
      return await ipcRenderer.invoke('markov:get-status');
    } catch {
      return {
        version: '0.1.0',
        platform: 'unknown',
        collectorConnected: false,
        activeDatabase: 'unknown',
      };
    }
  },
  pingCollector: async (endpoint?: string) => {
    try {
      return await ipcRenderer.invoke('markov:ping-collector', endpoint);
    } catch {
      return { ok: false, status: 0 };
    }
  },
  getSystemInfo: async () => {
    try {
      return await ipcRenderer.invoke('markov:get-system-info');
    } catch {
      return { platform: 'unknown', arch: 'unknown', nodeVersion: 'unknown' };
    }
  },
};

contextBridge.exposeInMainWorld('markovDesktop', api);
