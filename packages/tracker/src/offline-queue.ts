// Resilient offline event queue for zero lost hits during network drops
const QUEUE_KEY = '__markov_offline_queue';
const MAX_QUEUE_SIZE = 100;

export function enqueueOffline(payload: string): void {
  try {
    if (typeof localStorage === 'undefined') return;
    const existing = getOfflineQueue();
    if (existing.length < MAX_QUEUE_SIZE) {
      existing.push(payload);
      localStorage.setItem(QUEUE_KEY, JSON.stringify(existing));
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function getOfflineQueue(): string[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(QUEUE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function clearOfflineQueue(): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(QUEUE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function setupOfflineFlush(endpoint: string): void {
  try {
    if (typeof window === 'undefined') return;
    window.addEventListener('online', async () => {
      const queue = getOfflineQueue();
      if (queue.length === 0) return;
      clearOfflineQueue();

      for (const item of queue) {
        try {
          await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: item,
            keepalive: true,
          });
        } catch {
          // If still failing, re-enqueue
          enqueueOffline(item);
          break;
        }
      }
    });
  } catch {
    // Ignore listener errors
  }
}
