// Dummy Website Markov Integration Client
const MARKOV_ENDPOINT = 'http://localhost:8080/api/v1/collect';
const QUERY_ENDPOINT = 'http://localhost:8080/api/v1/events?site_id=demo_site';
const HEALTH_ENDPOINT = 'http://localhost:8080/api/v1/health';

let consent = { analytics_storage: true, ad_storage: true };

// Middleware Pipeline Implementation (Method 2)
async function sendMarkovEvent(eventName, properties = {}) {
  // 1. Consent Guard Middleware
  if (!consent.analytics_storage) {
    logAudit('CLIENT', `[Blocked] Event '${eventName}' dropped: analytics_storage=false`, 'log-error');
    return;
  }

  // 2. PII Scrubber Middleware
  const sanitized = { ...properties };
  delete sanitized.email;
  delete sanitized.password;

  const payload = {
    site_id: 'demo_site',
    event_name: eventName,
    path: window.location.pathname,
    referrer: document.referrer || undefined,
    properties: sanitized,
  };

  logAudit('CLIENT', `Dispatching '${eventName}' payload: ${JSON.stringify(sanitized)}`, 'log-client');

  try {
    const res = await fetch(MARKOV_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      logAudit('SERVER', `HTTP 202: Event accepted & buffered`, 'log-server');
    } else {
      logAudit('SERVER', `HTTP ${res.status}: Failed to collect`, 'log-error');
    }
  } catch (err) {
    logAudit('SERVER', `Network Error: ${err.message}`, 'log-error');
  }
}

// User Action Handlers (Method 1 Event Types)
function trackProductView(productId, price) {
  sendMarkovEvent('view_item', { item_id: productId, price, currency: 'USD' });
}

function trackAddToCart(productId, price) {
  sendMarkovEvent('add_to_cart', { item_id: productId, price, quantity: 1 });
}

function trackCheckout() {
  sendMarkovEvent('checkout_completed', {
    order_id: 'ord_' + Math.floor(Math.random() * 10000),
    amount: 329.98,
    currency: 'USD',
  });
}

function logAudit(source, text, cls) {
  const terminal = document.getElementById('auditLog');
  const entry = document.createElement('div');
  entry.className = `log-entry ${cls}`;
  const time = new Date().toLocaleTimeString();
  entry.textContent = `[${time}] [${source}] ${text}`;
  terminal.appendChild(entry);
  terminal.scrollTop = terminal.scrollHeight;
}

function clearAuditLog() {
  document.getElementById('auditLog').innerHTML = '';
}

async function queryBackendEvents() {
  try {
    const res = await fetch(QUERY_ENDPOINT);
    const data = await res.json();
    logAudit('SERVER', `Fetched ${data.length} persisted events from DB`, 'log-server');
  } catch (e) {
    logAudit('SERVER', `Failed to query events: ${e.message}`, 'log-error');
  }
}

// Check Backend Health
async function checkHealth() {
  const badge = document.getElementById('backendStatus');
  try {
    const res = await fetch(HEALTH_ENDPOINT);
    if (res.ok) {
      badge.textContent = 'Backend: Connected (Port 8080)';
      badge.className = 'status-badge status-ok';
    } else {
      badge.textContent = 'Backend: Error';
      badge.className = 'status-badge status-err';
    }
  } catch (_) {
    badge.textContent = 'Backend: Offline';
    badge.className = 'status-badge status-err';
  }
}

// Consent Event Listeners
document.getElementById('consentAnalytics').addEventListener('change', (e) => {
  consent.analytics_storage = e.target.checked;
});
document.getElementById('consentAds').addEventListener('change', (e) => {
  consent.ad_storage = e.target.checked;
});

// Auto-track Initial Pageview & Health
window.addEventListener('DOMContentLoaded', () => {
  checkHealth();
  sendMarkovEvent('page_view', { title: document.title });
});
