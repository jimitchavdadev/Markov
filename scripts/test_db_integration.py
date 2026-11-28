#!/usr/bin/env python3
"""End-to-end integration test for Markov with PostgreSQL and MongoDB.

Tests:
1. Seamless SQL ↔ NoSQL runtime switching.
2. Ingestion of dummy-website analytics events.
3. Database storage size validation (< 1GB ceiling).
"""

import json
import os
import subprocess
import sys
import time
import urllib.request

COLLECTOR_BIN = "./target/debug/markov-collector"
BASE_URL = "http://localhost:8080"


def send_event(payload: dict) -> bool:
    url = f"{BASE_URL}/api/v1/collect"
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=5) as res:
            return res.status in (200, 202)
    except Exception as e:
        print(f"Failed to send event: {e}", file=sys.stderr)
        return False


def query_events(site_id: str) -> list:
    url = f"{BASE_URL}/api/v1/events?site_id={site_id}"
    req = urllib.request.Request(url)
    with urllib.request.urlopen(req, timeout=5) as res:
        return json.loads(res.read().decode("utf-8"))


def query_stats(site_id: str) -> dict:
    url = f"{BASE_URL}/api/v1/stats?site_id={site_id}"
    req = urllib.request.Request(url)
    with urllib.request.urlopen(req, timeout=5) as res:
        return json.loads(res.read().decode("utf-8"))


def wait_for_health(timeout: int = 15) -> bool:
    start = time.time()
    while time.time() - start < timeout:
        try:
            req = urllib.request.Request(f"{BASE_URL}/api/v1/health")
            with urllib.request.urlopen(req, timeout=2) as res:
                if res.status == 200:
                    return True
        except Exception:
            time.sleep(0.5)
    return False


def test_database_provider(db_type: str, env_vars: dict) -> bool:
    print(f"\n==========================================")
    print(f"=== TESTING PROVIDER: {db_type.upper()} ===")
    print(f"==========================================")

    env = os.environ.copy()
    env.update(env_vars)

    proc = subprocess.Popen([COLLECTOR_BIN], env=env)
    try:
        if not wait_for_health():
            print(f"[FAIL] {db_type} collector failed to start within timeout.")
            return False
        print(f"[OK] {db_type} collector is healthy on port 8080.")

        # Simulate events from the dummy website
        events = [
            {"site_id": "test_site", "event_name": "page_view", "path": "/"},
            {"site_id": "test_site", "event_name": "view_item", "properties": {"item_id": "shoe-1", "price": 129.99}},
            {"site_id": "test_site", "event_name": "add_to_cart", "properties": {"item_id": "shoe-1", "price": 129.99}},
            {"site_id": "test_site", "event_name": "checkout_completed", "properties": {"order_id": "ord_101", "amount": 129.99}},
        ]

        for ev in events:
            assert send_event(ev), f"Failed to ingest {ev['event_name']}"
            print(f"  -> Ingested: {ev['event_name']}")

        # Give the event buffer time to flush to the repository
        time.sleep(2.0)

        # Query events from database
        persisted = query_events("test_site")
        print(f"[OK] Successfully queried {len(persisted)} events from {db_type} database.")
        if len(persisted) < len(events):
            print(f"[FAIL] Expected at least {len(events)} events, found {len(persisted)}")
            return False

        # Query stats & verify size < 1GB
        stats = query_stats("test_site")
        size_bytes = stats.get("storage_size_bytes", 0)
        size_mb = stats.get("storage_size_mb", 0.0)
        print(f"[STATS] Storage size: {size_bytes} bytes ({size_mb:.4f} MB).")
        assert size_bytes < 1024 * 1024 * 1024, "Storage exceeded 1GB limit!"
        print(f"[OK] Storage size is well below 1GB limit.")

        return True
    finally:
        proc.terminate()
        proc.wait()
        print(f"[CLEANUP] Stopped {db_type} collector process.")


def main() -> int:
    # 1. Test PostgreSQL (SQL Provider)
    sql_ok = test_database_provider("sql", {
        "MARKOV_DB_TYPE": "sql",
        "DATABASE_URL": "postgres://markov:markov_secure_pwd@localhost:5433/markov_test",
        "MARKOV_PORT": "8080",
    })

    # 2. Test MongoDB (NoSQL Provider)
    mongo_ok = test_database_provider("mongo", {
        "MARKOV_DB_TYPE": "mongo",
        "MONGO_URL": "mongodb://localhost:27017",
        "MONGO_DB_NAME": "markov_test",
        "MARKOV_PORT": "8080",
    })

    if sql_ok and mongo_ok:
        print("\n[SUCCESS] Both PostgreSQL and MongoDB passed all end-to-end integration tests!")
        return 0
    else:
        print("\n[FAILURE] Integration tests failed.")
        return 1


if __name__ == "__main__":
    sys.exit(main())
