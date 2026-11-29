#!/usr/bin/env bash
# ==============================================================================
# Markov Unified Development Environment
# Starts Backend (Axum Collector) & Frontend (Next.js Studio) with hot reload.
# Optional: --desktop launches the Electron Desktop Studio.
# ==============================================================================
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
BOLD='\033[1m'
NC='\033[0m'

PORT_BACKEND="${MARKOV_PORT:-8080}"
PORT_FRONTEND="3000"
RUN_DESKTOP=false

while [ $# -gt 0 ]; do
  case "$1" in
    --desktop)
      RUN_DESKTOP=true
      shift
      ;;
    --help|-h)
      echo -e "${BOLD}Markov Unified Startup Script${NC}"
      echo -e "Usage: ./start.sh [options]"
      echo ""
      echo "Options:"
      echo "  --desktop    Launch Electron Desktop Studio once web studio is live"
      echo "  --help, -h   Show this help message"
      echo ""
      echo "Environment variables:"
      echo "  DATABASE_URL  Database connection string (default: sqlite://markov.db?mode=rwc)"
      echo "  MARKOV_PORT   Collector backend port (default: 8080)"
      echo "  RUST_LOG      Rust tracing log level (default: info)"
      exit 0
      ;;
    *)
      echo -e "${RED}Unknown argument: $1${NC}. Use --help for usage."
      exit 1
      ;;
  esac
done

export DATABASE_URL="${DATABASE_URL:-sqlite://markov.db?mode=rwc}"
export RUST_LOG="${RUST_LOG:-info}"
export NEXT_PUBLIC_COLLECTOR_URL="${NEXT_PUBLIC_COLLECTOR_URL:-http://127.0.0.1:${PORT_BACKEND}}"

echo -e "${BOLD}${CYAN}=====================================================${NC}"
echo -e "${BOLD}${CYAN}         MARKOV ANALYTICS & TAG STUDIO              ${NC}"
echo -e "${BOLD}${CYAN}=====================================================${NC}"
echo -e "${BLUE}▶ Backend DB:${NC}       ${DATABASE_URL}"
echo -e "${BLUE}▶ Backend Port:${NC}     ${PORT_BACKEND} (Hot-reload enabled)"
echo -e "${BLUE}▶ Frontend Port:${NC}    ${PORT_FRONTEND} (Next.js Fast Refresh enabled)"
echo -e "${BLUE}▶ Desktop Mode:${NC}     $([ "$RUN_DESKTOP" = true ] && echo "${GREEN}Enabled${NC}" || echo "Disabled (use --desktop to launch)")"
echo -e "${CYAN}-----------------------------------------------------${NC}"

# Free ports if already bound
free_port() {
  local p=$1
  if lsof -ti:"$p" &>/dev/null; then
    echo -e "${YELLOW}Port $p is currently in use. Releasing port...${NC}"
    fuser -k "${p}/tcp" 2>/dev/null || true
    sleep 0.5
  fi
}
free_port "$PORT_BACKEND"
free_port "$PORT_FRONTEND"

# Pre-build client tracker bundle
if [ -d "packages/tracker" ]; then
  echo -e "${BLUE}▶ Building Tracker SDK bundle...${NC}"
  (cd packages/tracker && (bun run build 2>/dev/null || pnpm run build 2>/dev/null || true))
fi

# Cleanup on exit
PIDS=()
CLEANED_UP=0
cleanup() {
  if [ "$CLEANED_UP" -eq 1 ]; then
    return
  fi
  CLEANED_UP=1
  trap - SIGINT SIGTERM EXIT
  echo ""
  echo -e "${YELLOW}Shutting down Markov development servers...${NC}"
  for pid in "${PIDS[@]}"; do
    kill "$pid" 2>/dev/null || true
  done
  fuser -k "${PORT_BACKEND}/tcp" 2>/dev/null || true
  fuser -k "${PORT_FRONTEND}/tcp" 2>/dev/null || true
  echo -e "${GREEN}All services cleanly stopped.${NC}"
}
trap cleanup SIGINT SIGTERM EXIT

# 1. Start Rust Backend with file watcher
echo -e "${GREEN}▶ Starting Rust Collector with Hot-Reload...${NC}"
if command -v cargo-watch &>/dev/null; then
  cargo watch -w apps/backend -w Cargo.toml -x "run --bin markov-collector" &
elif command -v bunx &>/dev/null; then
  bunx nodemon -e rs,toml -w apps/backend -w Cargo.toml --exec "cargo run --bin markov-collector" &
elif command -v npx &>/dev/null; then
  npx nodemon -e rs,toml -w apps/backend -w Cargo.toml --exec "cargo run --bin markov-collector" &
else
  echo -e "${YELLOW}Watcher not found. Running backend in standard mode...${NC}"
  cargo run --bin markov-collector &
fi
PIDS+=($!)

# 2. Start Next.js Frontend with Fast Refresh
echo -e "${GREEN}▶ Starting Next.js Studio with Fast Refresh...${NC}"
(
  cd apps/frontend
  if command -v bun &>/dev/null; then
    bun run dev
  elif command -v pnpm &>/dev/null; then
    pnpm dev
  else
    npm run dev
  fi
) &
PIDS+=($!)

# 3. Optional Electron Desktop Studio
if [ "$RUN_DESKTOP" = true ]; then
  (
    echo -e "${BLUE}▶ Waiting for Web Studio to be ready before launching Desktop...${NC}"
    for _ in {1..30}; do
      if curl -s -o /dev/null "http://localhost:${PORT_FRONTEND}"; then
        break
      fi
      sleep 1
    done
    echo -e "${GREEN}▶ Launching Electron Desktop Studio...${NC}"
    cd apps/desktop
    (bun run build 2>/dev/null || pnpm run build 2>/dev/null || true)
    if command -v bunx &>/dev/null; then
      bunx electron .
    else
      npx electron .
    fi
  ) &
  PIDS+=($!)
fi

# Print live access points
sleep 2
echo -e "${BOLD}${GREEN}✔ Markov is running with hot reload!${NC}"
echo -e "  - ${BOLD}Web Studio:${NC}      http://localhost:${PORT_FRONTEND}"
echo -e "  - ${BOLD}Collector API:${NC}   http://localhost:${PORT_BACKEND}/api/v1/health"
echo -e "  - ${BOLD}Looker BI:${NC}       http://localhost:${PORT_FRONTEND}/looker"
echo -e "  - ${BOLD}DebugView:${NC}       http://localhost:${PORT_FRONTEND}/debugview"
echo -e "  - ${BOLD}Tag Manager:${NC}     http://localhost:${PORT_FRONTEND}/tags"
echo -e "${CYAN}Press Ctrl+C to stop all services.${NC}"

# Keep script running and wait for background jobs
wait
