function log(msg, type = "info") {
  const terminal = document.getElementById("consoleLog");
  if (!terminal) return;
  const line = document.createElement("div");
  line.style.color = type === "error" ? "#ffb4ab" : type === "success" ? "#4edea3" : "#bbcabf";
  line.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
  terminal.appendChild(line);
  terminal.scrollTop = terminal.scrollHeight;
}

function connectStudio() {
  log("Connecting to Markov Web Studio at http://localhost:3000...", "info");
  window.location.href = "http://localhost:3000";
}

async function pingCollector() {
  if (!window.markovDesktop) {
    log("IPC Bridge unavailable", "error");
    return;
  }
  try {
    const res = await window.markovDesktop.pingCollector();
    if (res && res.ok) {
      log(`Collector Core online (HTTP ${res.status})`, "success");
    } else {
      log(`Collector Core unreachable (status: ${res ? res.status : 0})`, "error");
    }
  } catch (err) {
    log(`Collector ping error: ${err instanceof Error ? err.message : String(err)}`, "error");
  }
}

async function init() {
  log("Electron desktop process mounted", "info");
  if (window.markovDesktop) {
    try {
      const info = await window.markovDesktop.getSystemInfo();
      log(`Platform: ${info.platform} (${info.arch}), Node: ${info.nodeVersion}`, "success");
      const status = await window.markovDesktop.getStatus();
      const statusEl = document.getElementById("electron-status");
      if (statusEl) {
        statusEl.textContent = status.collectorConnected ? "Collector: Connected" : "Collector: Standalone";
      }
    } catch (err) {
      log(`Failed to get desktop status: ${err}`, "error");
    }
  }
}

window.addEventListener("DOMContentLoaded", init);
