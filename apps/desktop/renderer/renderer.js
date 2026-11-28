function log(msg, type = 'info') {
  try {
    const terminal = document.getElementById('consoleLog');
    if (!terminal) return;
    const line = document.createElement('div');
    line.style.color = type === 'error' ? '#f87171' : type === 'success' ? '#34d399' : '#94a3b8';
    line.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
    terminal.appendChild(line);
    terminal.scrollTop = terminal.scrollHeight;
  } catch (err) {
    console.error('[Markov Renderer] Log rendering error:', err);
  }
}

async function checkSystem() {
  if (!window.markovDesktop) {
    log('IPC Bridge unavailable (running outside Electron)', 'error');
    return;
  }
  try {
    const info = await window.markovDesktop.getSystemInfo();
    const status = await window.markovDesktop.getStatus();
    const envInfo = document.getElementById('envInfo');
    if (envInfo) {
      envInfo.innerHTML = `
        Platform: <b>${info.platform}</b> (${info.arch})<br/>
        Node.js: <b>v${info.nodeVersion}</b><br/>
        App Version: <b>${status.version}</b>
      `;
    }
    log(`System initialized: ${info.platform} (${info.arch})`, 'success');
  } catch (err) {
    log(`Failed to get system info: ${err instanceof Error ? err.message : String(err)}`, 'error');
  }
}

async function pingCollector() {
  if (!window.markovDesktop) {
    log('IPC Bridge unavailable', 'error');
    return;
  }
  const badge = document.getElementById('collectorStatus');
  try {
    const res = await window.markovDesktop.pingCollector();
    if (badge) {
      if (res && res.ok) {
        badge.textContent = 'Collector: Online (Port 8080)';
        badge.className = 'badge badge-ok';
        log('Collector ping successful (HTTP 200)', 'success');
      } else {
        badge.textContent = 'Collector: Offline';
        badge.className = 'badge badge-err';
        log(`Collector ping failed: HTTP ${res ? res.status : 'offline'}`, 'error');
      }
    }
  } catch (err) {
    if (badge) {
      badge.textContent = 'Collector: Error';
      badge.className = 'badge badge-err';
    }
    log(`Collector ping error: ${err instanceof Error ? err.message : String(err)}`, 'error');
  }
}

window.addEventListener('DOMContentLoaded', () => {
  log('Renderer process mounted');
  checkSystem();
  pingCollector();
});
