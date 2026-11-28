function log(msg, type = 'info') {
  const terminal = document.getElementById('consoleLog');
  const line = document.createElement('div');
  line.style.color = type === 'error' ? '#f87171' : type === 'success' ? '#34d399' : '#94a3b8';
  line.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
  terminal.appendChild(line);
  terminal.scrollTop = terminal.scrollHeight;
}

async function checkSystem() {
  if (!window.markovDesktop) {
    log('IPC Bridge unavailable (running outside Electron)', 'error');
    return;
  }
  try {
    const info = await window.markovDesktop.getSystemInfo();
    const status = await window.markovDesktop.getStatus();
    document.getElementById('envInfo').innerHTML = `
      Platform: <b>${info.platform}</b> (${info.arch})<br/>
      Node.js: <b>v${info.nodeVersion}</b><br/>
      App Version: <b>${status.version}</b>
    `;
    log(`System initialized: ${info.platform} (${info.arch})`, 'success');
  } catch (err) {
    log(`Failed to get system info: ${err.message}`, 'error');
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
    if (res.ok) {
      badge.textContent = 'Collector: Online (Port 8080)';
      badge.className = 'badge badge-ok';
      log('Collector ping successful (HTTP 200)', 'success');
    } else {
      badge.textContent = 'Collector: Offline';
      badge.className = 'badge badge-err';
      log(`Collector ping failed: HTTP ${res.status}`, 'error');
    }
  } catch (err) {
    badge.textContent = 'Collector: Error';
    badge.className = 'badge badge-err';
    log(`Collector ping error: ${err.message}`, 'error');
  }
}

window.addEventListener('DOMContentLoaded', () => {
  log('Renderer process mounted');
  checkSystem();
  pingCollector();
});
