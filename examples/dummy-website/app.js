// Dummy Website Markov Integration Client with Dual-Mode Support
const MARKOV_ENDPOINT = 'http://localhost:8080/api/v1/collect';
const QUERY_ENDPOINT = 'http://localhost:8080/api/v1/events?site_id=demo_site';
const HEALTH_ENDPOINT = 'http://localhost:8080/api/v1/health';

let activeMode = 'dev';
let consent = { analytics_storage: true, ad_storage: true };

function switchMode(mode) {
  activeMode = mode;
  document.getElementById('btnDevMode').className = `mode-btn ${mode === 'dev' ? 'active' : ''}`;
  document.getElementById('btnUiMode').className = `mode-btn ${mode === 'ui' ? 'active' : ''}`;
  document.getElementById('devControls').style.display = mode === 'dev' ? 'block' : 'none';
  document.getElementById('uiControls').style.display = mode === 'ui' ? 'block' : 'none';
  logAudit('MODE', `Switched to ${mode === 'dev' ? 'Mode 1: Developer-First' : 'Mode 2: Classic UI Tag Manager'}`, 'log-client');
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
  if (activeMode !== 'ui') return;
  const target = e.target.closest('[data-markov-track]');
  if (!target) return;

  const eventName = target.getAttribute('data-markov-track');
  const props = {};
  for (const attr of Array.from(target.attributes)) {
    if (attr.name.startsWith('data-markov-') && attr.name !== 'data-markov-track') {
      const key = attr.name.replace('data-markov-', '').replace(/-/g, '_');
      props[key] = attr.value;
    }
  }
  sendMarkovEvent(eventName, props);
});

function logAudit(source, text, cls) {
  const terminal = document.getElementById('auditLog');
  const entry = document.createElement('div');
  entry.className = `log-entry ${cls}`;
  entry.textContent = `[${new Date().toLocaleTimeString()}] [${source}] ${text}`;
  terminal.appendChild(entry);
  terminal.scrollTop = terminal.scrollHeight;
}

function clearAuditLog() { document.getElementById('auditLog').innerHTML = ''; }

async function queryBackendEvents() {
  try {
    const res = await fetch(QUERY_ENDPOINT);
    const data = await res.json();
    logAudit('SERVER', `Fetched ${data.length} persisted events from DB`, 'log-server');
  } catch (e) {
    logAudit('SERVER', `Failed to query: ${e.message}`, 'log-error');
  }
}

async function checkHealth() {
  const badge = document.getElementById('backendStatus');
  try {
    const res = await fetch(HEALTH_ENDPOINT);
    if (res.ok) {
      badge.textContent = 'Backend: Online (8080)';
      badge.className = 'status-badge status-ok';
    } else {
      badge.textContent = 'Backend: Error';
      badge.className = 'status-badge status-err';
    }
  } catch {
    badge.textContent = 'Backend: Offline';
    badge.className = 'status-badge status-err';
  }
}

window.addEventListener('DOMContentLoaded', () => {
  checkHealth();
  setInterval(checkHealth, 5000);
});
