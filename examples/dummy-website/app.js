// Dummy Website Markov Integration Client with Dual-Mode Support
const MARKOV_ENDPOINT = 'http://localhost:8080/api/v1/collect';
const QUERY_ENDPOINT = 'http://localhost:8080/api/v1/events?site_id=demo_site';
const HEALTH_ENDPOINT = 'http://localhost:8080/api/v1/health';

let activeMode = 'dev';
let consent = { analytics_storage: true, ad_storage: true };

function switchMode(mode) {
  try {
    activeMode = mode;
    const btnDev = document.getElementById('btnDevMode');
    const btnUi = document.getElementById('btnUiMode');
    const devControls = document.getElementById('devControls');
    const uiControls = document.getElementById('uiControls');

    if (btnDev) btnDev.className = `mode-btn ${mode === 'dev' ? 'active' : ''}`;
    if (btnUi) btnUi.className = `mode-btn ${mode === 'ui' ? 'active' : ''}`;
    if (devControls) devControls.style.display = mode === 'dev' ? 'block' : 'none';
    if (uiControls) uiControls.style.display = mode === 'ui' ? 'block' : 'none';
    logAudit('MODE', `Switched to ${mode === 'dev' ? 'Mode 1: Developer-First' : 'Mode 2: Classic UI Tag Manager'}`, 'log-client');
  } catch (err) {
    console.error('[Markov Dummy] Failed switching mode:', err);
  }
}

async function sendMarkovEvent(eventName, properties = {}) {
  if (!consent.analytics_storage) {
    logAudit('CLIENT', `[Blocked] Event '${eventName}' dropped by consent guard`, 'log-error');
    return;
  }

  const sanitized = { ...properties, _mode: activeMode };
  delete sanitized.email;
  delete sanitized.password;

  const payload = {
    site_id: 'demo_site',
    event_name: eventName,
    path: window.location.pathname,
    referrer: document.referrer || undefined,
    properties: sanitized,
  };

  logAudit('CLIENT', `[${activeMode.toUpperCase()}] Dispatching '${eventName}': ${JSON.stringify(sanitized)}`, 'log-client');

  try {
    const res = await fetch(MARKOV_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      logAudit('SERVER', `HTTP 202: Event buffered in Rust collector`, 'log-server');
    } else {
      logAudit('SERVER', `HTTP ${res.status}: Ingestion error`, 'log-error');
    }
  } catch (err) {
    logAudit('SERVER', `Network Error: ${err.message}`, 'log-error');
  }
}

// Mode 1: Code-First User Handlers
function trackProductView(id, price) { sendMarkovEvent('view_item', { item_id: id, price }); }
function trackAddToCart(id, price) { sendMarkovEvent('add_to_cart', { item_id: id, price, qty: 1 }); }
function trackCheckout() { sendMarkovEvent('checkout_completed', { amount: 329.98, currency: 'USD' }); }

// Mode 2: Declarative Auto-Tracking Delegation
document.addEventListener('click', (e) => {
  try {
    if (activeMode !== 'ui') return;
    const target = e.target && e.target.closest ? e.target.closest('[data-markov-track]') : null;
    if (!target) return;

    const eventName = target.getAttribute('data-markov-track');
    if (!eventName) return;

    const props = {};
    for (const attr of Array.from(target.attributes)) {
      if (attr.name.startsWith('data-markov-') && attr.name !== 'data-markov-track') {
        const key = attr.name.replace('data-markov-', '').replace(/-/g, '_');
        props[key] = attr.value;
      }
    }
    sendMarkovEvent(eventName, props);
  } catch (err) {
    console.error('[Markov Dummy] Auto-track click handling error:', err);
  }
});

function logAudit(source, text, cls) {
  try {
    const terminal = document.getElementById('auditLog');
    if (!terminal) return;
    const entry = document.createElement('div');
    entry.className = `log-entry ${cls}`;
    entry.textContent = `[${new Date().toLocaleTimeString()}] [${source}] ${text}`;
    terminal.appendChild(entry);
    terminal.scrollTop = terminal.scrollHeight;
  } catch (err) {
    console.error('[Markov Dummy] logAudit error:', err);
  }
}

function clearAuditLog() {
  try {
    const terminal = document.getElementById('auditLog');
    if (terminal) terminal.innerHTML = '';
  } catch (err) {
    console.error('[Markov Dummy] clearAuditLog error:', err);
  }
}

async function queryBackendEvents() {
  try {
    const res = await fetch(QUERY_ENDPOINT);
    if (!res.ok) {
      logAudit('SERVER', `Failed to query: HTTP ${res.status}`, 'log-error');
      return;
    }
    const data = await res.json();
    const count = Array.isArray(data) ? data.length : (data.events ? data.events.length : 0);
    logAudit('SERVER', `Fetched ${count} persisted events from DB`, 'log-server');
  } catch (e) {
    logAudit('SERVER', `Failed to query: ${e instanceof Error ? e.message : String(e)}`, 'log-error');
  }
}

async function checkHealth() {
  const badge = document.getElementById('backendStatus');
  try {
    const res = await fetch(HEALTH_ENDPOINT);
    if (badge) {
      if (res.ok) {
        badge.textContent = 'Backend: Online (8080)';
        badge.className = 'status-badge status-ok';
      } else {
        badge.textContent = 'Backend: Error';
        badge.className = 'status-badge status-err';
      }
    }
  } catch {
    if (badge) {
      badge.textContent = 'Backend: Offline';
      badge.className = 'status-badge status-err';
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  try {
    checkHealth();
    setInterval(checkHealth, 5000);
  } catch (err) {
    console.error('[Markov Dummy] DOMContentLoaded init error:', err);
  }
});
});
