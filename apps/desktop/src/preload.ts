import { contextBridge, ipcRenderer } from 'electron';
import { DesktopStatus, MarkovDesktopAPI } from './types';

const api: MarkovDesktopAPI = {
  getStatus: (): Promise<DesktopStatus> => {
    return ipcRenderer.invoke('markov:get-status');
  },
  pingCollector: (endpoint?: string) => {
    return ipcRenderer.invoke('markov:ping-collector', endpoint);
  },
  getSystemInfo: () => {
    return ipcRenderer.invoke('markov:get-system-info');
  },
};

contextBridge.exposeInMainWorld('markovDesktop', api);
