import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'path';
import { DesktopStatus } from './types';

let mainWindow: BrowserWindow | null = null;

function createWindow(): void {
  try {
    mainWindow = new BrowserWindow({
      width: 1200,
      height: 800,
      minWidth: 900,
      minHeight: 600,
      title: 'Markov Desktop Studio',
      backgroundColor: '#090d16',
      webPreferences: {
        preload: path.join(__dirname, 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
      },
    });

    const studioUrl = process.env.MARKOV_STUDIO_URL;
    if (studioUrl) {
      mainWindow.loadURL(studioUrl).catch((err) => {
        console.error('[Markov Desktop] Failed to load studio URL:', err);
      });
    } else {
      const rendererPath = path.join(__dirname, '../renderer/index.html');
      mainWindow.loadFile(rendererPath).catch((err) => {
        console.error('[Markov Desktop] Failed to load local renderer file:', err);
      });
    }

    mainWindow.on('closed', () => {
      mainWindow = null;
    });
  } catch (err) {
    console.error('[Markov Desktop] Error creating BrowserWindow:', err);
  }
}

// IPC Handlers
ipcMain.handle('markov:get-status', async (): Promise<DesktopStatus> => {
  let collectorConnected = false;
  let activeDb: 'sql' | 'mongo' | 'unknown' = 'unknown';

  try {
    const res = await fetch('http://localhost:8080/api/v1/health', { method: 'GET' });
    if (res.ok) {
      collectorConnected = true;
      activeDb = 'sql';
    }
  } catch (err) {
    collectorConnected = false;
  }

  return {
    version: '0.1.0',
    platform: process.platform,
    collectorConnected,
    activeDatabase: activeDb,
  };
});

ipcMain.handle('markov:ping-collector', async (_, endpoint = 'http://localhost:8080/api/v1/health') => {
  try {
    const res = await fetch(endpoint);
    return { ok: res.ok, status: res.status };
  } catch (err) {
    return { ok: false, status: 0 };
  }
});

ipcMain.handle('markov:get-system-info', async () => {
  try {
    return {
      platform: process.platform,
      arch: process.arch,
      nodeVersion: process.versions.node,
    };
  } catch (err) {
    return {
      platform: 'unknown',
      arch: 'unknown',
      nodeVersion: 'unknown',
    };
  }
});

// Lifecycle and unhandled error events
process.on('uncaughtException', (err) => {
  console.error('[Markov Desktop] Uncaught exception:', err);
});

process.on('unhandledRejection', (reason) => {
  console.error('[Markov Desktop] Unhandled rejection:', reason);
});

app.whenReady().then(() => {
  try {
    createWindow();
  } catch (err) {
    console.error('[Markov Desktop] Error during ready startup:', err);
  }

  app.on('activate', () => {
    try {
      if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
      }
    } catch (err) {
      console.error('[Markov Desktop] Error on activate:', err);
    }
  });
}).catch((err) => {
  console.error('[Markov Desktop] app.whenReady failed:', err);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
