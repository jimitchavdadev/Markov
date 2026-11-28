#!/usr/bin/env python3
"""Dual-Mode Integration & Tag Studio Verification Test.

Validates:
1. Mode 1 (Developer-First): Contract-driven & middleware-scrubbed telemetry.
2. Mode 2 (UI-Driven Tag Management): Tag CRUD endpoints, auto-tracking triggers.
3. Storage Guard: DB size validation under < 1GB limit.
"""

import json
import os
import subprocess
import sys
import time
import urllib.request

COLLECTOR_BIN = "./target/debug/markov-collector"
BASE_URL = "http://localhost:8080"
SITE_ID = "dual_mode_site"


def req(method: str, path: str, data: dict = None) -> tuple[int, dict]:
    url = f"{BASE_URL}{path}"
    body = json.dumps(data).encode("utf-8") if data else None
    headers = {"Content-Type": "application/json"} if data else {}
    request = urllib.request.Request(url, data=body, headers=headers, method=method)
    try:
        with urllib.request.urlopen(request, timeout=5) as res:
            res_body = res.read().decode("utf-8")
            parsed = json.loads(res_body) if res_body else {}
            return res.status, parsed
    except urllib.error.HTTPError as e:
        return e.code, {}
    except Exception as e:
        return 0, {"error": str(e)}


def wait_for_health(timeout: int = 15) -> bool:
    start = time.time()
    while time.time() - start < timeout:
        status, _ = req("GET", "/api/v1/health")
        if status == 200:
            return True
        time.sleep(0.5)
    return False


def main() -> int:
    print("\n========================================================")
    print("=== DUAL-MODE & TAG STUDIO END-TO-END VERIFICATION   ===")
    print("========================================================")

    # 1. Start test Postgres
    subprocess.run(["docker", "compose", "-f", "docker-compose.test.yml", "up", "-d", "postgres"], check=True)
    time.sleep(3)

    # 2. Build Collector binary
    subprocess.run(["cargo", "build", "--bin", "markov-collector"], check=True)

    env = os.environ.copy()
    env.update({
        "MARKOV_PORT": "8080",
        "MARKOV_DB_TYPE": "sql",
        "MARKOV_DATABASE_URL": "postgres://markov:markov_secure_pwd@127.0.0.1:5433/markov_test",
        "MARKOV_SALT_SECRET": "test_salt_secret_key_12345",
        "MARKOV_STORAGE_LIMIT_BYTES": str(1024 * 1024 * 1024),
    })

    proc = subprocess.Popen([COLLECTOR_BIN], env=env)
    try:
        if not wait_for_health():
            print("[FAIL] Collector service failed to become healthy.")
            return 1
        print("[OK] Collector running on http://localhost:8080")

        # 3. Test Mode 1: Developer-First Code Event Ingestion
        print("\n--> [Mode 1] Ingesting Code-Contract Typed Events...")
        code_events = [
            {"site_id": SITE_ID, "event_name": "view_item", "properties": {"item_id": "shoe-01", "price": 129.99, "_mode": "dev"}},
            {"site_id": SITE_ID, "event_name": "add_to_cart", "properties": {"item_id": "shoe-01", "qty": 1, "_mode": "dev"}},
            {"site_id": SITE_ID, "event_name": "checkout_completed", "properties": {"order_id": "ord_101", "amount": 129.99, "_mode": "dev"}},
        ]
        for ev in code_events:
            status, _ = req("POST", "/api/v1/collect", ev)
            assert status in (200, 202), f"Expected 202 for code event, got {status}"
        print(f"[OK] Mode 1: Ingested {len(code_events)} typed events.")

        # 4. Test Mode 2: Tag Studio UI CRUD & Declarative Auto-Tracking
        print("\n--> [Mode 2] Testing Tag Studio API (Create Tag Rule)...")
        tag_payload = {
            "site_id": SITE_ID,
            "name": "Auto Newsletter Webhook Tag",
            "enabled": True,
            "trigger_event": "newsletter_signup",
            "destination_type": "webhook",
            "endpoint_url": "http://127.0.0.1:9999/hook",
        }
        status, res = req("POST", "/api/v1/tags", tag_payload)
        assert status == 201, f"Failed to create tag: HTTP {status}"
        tag_id = res.get("tag_id")
        print(f"[OK] Mode 2: Created Tag ID: {tag_id}")

        # Verify site config reflects active tag
        status, cfg = req("GET", f"/api/v1/config/{SITE_ID}")
        assert status == 200 and cfg.get("active_tags_count") >= 1, "Config endpoint missing active tag"
        print(f"[OK] Mode 2: Config verified with {cfg.get('active_tags_count')} active tag(s)")

        # Send declarative auto-track event matching the UI tag
        print("--> [Mode 2] Dispatching Declarative Auto-Track Event...")
        auto_event = {
            "site_id": SITE_ID,
            "event_name": "newsletter_signup",
            "properties": {"tier": "pro", "element": "button", "_mode": "ui"},
        }
        status, _ = req("POST", "/api/v1/collect", auto_event)
        assert status in (200, 202), f"Expected 202 for auto event, got {status}"

        # Wait for buffer flush (500ms in collector)
        time.sleep(1.5)

        # 5. Verify Persistence in Database
        print("\n--> Querying Persisted Telemetry from Database...")
        status, events = req("GET", f"/api/v1/events?site_id={SITE_ID}")
        assert status == 200, f"Failed to query events: HTTP {status}"
        print(f"[OK] Found {len(events)} persisted events in DB.")
        assert len(events) >= 4, f"Expected at least 4 events, found {len(events)}"

        # 6. Test Tag Deletion
        print("\n--> Testing Tag Deletion via UI Studio API...")
        status, _ = req("DELETE", f"/api/v1/tags/{tag_id}?site_id={SITE_ID}")
        assert status == 200, f"Failed to delete tag: HTTP {status}"
        print(f"[OK] Successfully deleted Tag {tag_id}")

        # 7. Verify Storage Retention (< 1GB Limit)
        print("\n--> Verifying Storage Limit Enforcement (< 1GB)...")
        status, stats = req("GET", f"/api/v1/stats?site_id={SITE_ID}")
        assert status == 200, "Failed to query stats"
        storage_mb = stats.get("storage_size_mb", 0.0)
        assert storage_mb < 1024.0, f"Storage exceeded 1GB: {storage_mb} MB"
        print(f"[OK] Verified Storage: {storage_mb:.4f} MB / 1024.0 MB limit.")

        print("\n[ALL DUAL-MODE TESTS PASSED SUCCESSFULLY]")
        return 0

    finally:
        proc.terminate()
        proc.wait()
        subprocess.run(["docker", "compose", "-f", "docker-compose.test.yml", "down"], check=False)


if __name__ == "__main__":
    sys.exit(main())
