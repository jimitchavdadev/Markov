#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "=========================================================="
echo "=== STEP 1: Building Binaries in Optimized Release Mode ==="
echo "=========================================================="
cargo build --release --bin markov-collector --bin markov-lb --bin stress_test

echo "=========================================================="
echo "=== STEP 2: Starting PostgreSQL Test Storage           ==="
echo "=========================================================="
docker compose -f docker-compose.test.yml up -d postgres
sleep 2

# Cleanup trap
cleanup() {
    echo -e "\n--> Tearing down cluster processes..."
    kill $PID_W1 $PID_W2 $PID_W3 $PID_W4 $PID_LB 2>/dev/null || true
    docker compose -f docker-compose.test.yml down 2>/dev/null || true
}
trap cleanup EXIT

echo "=========================================================="
echo "=== STEP 3: Spawning 4-Node Collector Worker Cluster   ==="
echo "=========================================================="
COMMON_ENV="MARKOV_DB_TYPE=sql MARKOV_DATABASE_URL=postgres://markov:markov_secure_pwd@127.0.0.1:5433/markov_test MARKOV_SALT_SECRET=bench_salt"

env $COMMON_ENV MARKOV_PORT=8081 ./target/release/markov-collector & PID_W1=$!
env $COMMON_ENV MARKOV_PORT=8082 ./target/release/markov-collector & PID_W2=$!
env $COMMON_ENV MARKOV_PORT=8083 ./target/release/markov-collector & PID_W3=$!
env $COMMON_ENV MARKOV_PORT=8084 ./target/release/markov-collector & PID_W4=$!

echo "=========================================================="
echo "=== STEP 4: Spawning Native Load Balancer (Port 8080)  ==="
echo "=========================================================="
env MARKOV_LB_PORT=8080 \
    MARKOV_UPSTREAMS="http://127.0.0.1:8081,http://127.0.0.1:8082,http://127.0.0.1:8083,http://127.0.0.1:8084" \
    MARKOV_LB_STRATEGY="round_robin" \
    ./target/release/markov-lb & PID_LB=$!

sleep 3

# Verify Ingress Health
echo "Verifying Load Balancer ingress health..."
curl -s http://127.0.0.1:8080/api/v1/health > /dev/null || { echo "LB failed to respond"; exit 1; }
echo "[OK] Load Balancer online at http://127.0.0.1:8080"

echo "=========================================================="
echo "=== STEP 5: Executing 1,000,000 Hits Smoke Test        ==="
echo "=========================================================="
env TARGET_URL="http://127.0.0.1:8080/api/v1/collect" \
    TOTAL_REQUESTS=1000000 \
    CONCURRENCY=256 \
    ./target/release/stress_test

echo "=========================================================="
echo "=== STEP 6: Load Balancer Upstream Distribution Check  ==="
echo "=========================================================="
curl -s http://127.0.0.1:8080/lb/status | python3 -m json.tool
