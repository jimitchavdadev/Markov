use std::sync::atomic::{AtomicBool, AtomicU64, Ordering};
use std::sync::Arc;
use std::time::Instant;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let target_url = std::env::var("TARGET_URL")
        .unwrap_or_else(|_| "http://127.0.0.1:8080/api/v1/collect".into());

    let total_requests: u64 = std::env::var("TOTAL_REQUESTS")
        .unwrap_or_else(|_| "1000000".into())
        .parse()
        .unwrap_or(1_000_000);

    let concurrency: usize = std::env::var("CONCURRENCY")
        .unwrap_or_else(|_| "256".into())
        .parse()
        .unwrap_or(256);

    println!("\n=======================================================");
    println!("=== MARKOV 1,000,000 REQUESTS PEAK THROUGHPUT SMOKE ===");
    println!("=======================================================");
    println!("Target Ingress Endpoint: {target_url}");
    println!("Total Hits:              {total_requests}");
    println!("Concurrency Pool:        {concurrency} workers");

    let client = reqwest::Client::builder()
        .pool_idle_timeout(Some(std::time::Duration::from_secs(60)))
        .pool_max_idle_per_host(concurrency + 64)
        .tcp_nodelay(true)
        .build()?;

    let payload: &'static [u8] = Box::leak(
        serde_json::to_vec(&serde_json::json!({
            "site_id": "bench_site",
            "event_name": "page_view",
            "properties": { "path": "/products", "device": "mobile" }
        }))?
        .into_boxed_slice(),
    );

    let success_count = Arc::new(AtomicU64::new(0));
    let error_count = Arc::new(AtomicU64::new(0));
    let is_done = Arc::new(AtomicBool::new(false));

    let base_per_worker = total_requests / (concurrency as u64);
    let remainder = total_requests % (concurrency as u64);

    let start = Instant::now();
    let mut handles = Vec::with_capacity(concurrency);

    for i in 0..concurrency {
        let client = client.clone();
        let target = target_url.clone();
        let success = success_count.clone();
        let errors = error_count.clone();
        let worker_hits = if (i as u64) < remainder {
            base_per_worker + 1
        } else {
            base_per_worker
        };

        let handle = tokio::spawn(async move {
            for _ in 0..worker_hits {
                let req = client
                    .post(&target)
                    .header("content-type", "application/json")
                    .header("x-site-id", "bench_site")
                    .body(payload);

                match req.send().await {
                    Ok(resp) if resp.status().is_success() => {
                        success.fetch_add(1, Ordering::Relaxed);
                    }
                    _ => {
                        errors.fetch_add(1, Ordering::Relaxed);
                    }
                }
            }
        });
        handles.push(handle);
    }

    // Monitor progress
    let monitor_success = success_count.clone();
    let monitor_done = is_done.clone();
    let monitor_handle = tokio::spawn(async move {
        let mut last_count = 0u64;
        let mut last_time = Instant::now();
        let mut peak_window_rps = 0.0;

        loop {
            tokio::time::sleep(std::time::Duration::from_millis(500)).await;
            let current = monitor_success.load(Ordering::Relaxed);
            let now = Instant::now();
            let delta = current.saturating_sub(last_count);
            let elapsed_window = (now - last_time).as_secs_f64();
            let window_rps = if elapsed_window > 0.0 { delta as f64 / elapsed_window } else { 0.0 };

            if window_rps > peak_window_rps {
                peak_window_rps = window_rps;
            }

            let pct = (current as f64 / total_requests as f64) * 100.0;
            print!("\r[Progress: {:>5.1}%]  Ingested: {:>8}/{}  Current RPS: {:>9.1}  Peak RPS: {:>9.1}",
                pct, current, total_requests, window_rps, peak_window_rps
            );
            use std::io::Write;
            let _ = std::io::stdout().flush();

            if monitor_done.load(Ordering::Relaxed) || current >= total_requests {
                break;
            }
            last_count = current;
            last_time = now;
        }
        println!();
        peak_window_rps
    });

    for h in handles {
        let _ = h.await;
    }

    is_done.store(true, Ordering::SeqCst);
    let elapsed = start.elapsed();
    let peak_rps = monitor_handle.await.unwrap_or(0.0);
    let total_success = success_count.load(Ordering::SeqCst);
    let total_errors = error_count.load(Ordering::SeqCst);
    let avg_rps = (total_success as f64) / elapsed.as_secs_f64();

    println!("\n================== BENCHMARK RESULTS ==================");
    println!("Total Requests Attempted: {:>10}", total_requests);
    println!("Successful Ingestions:    {:>10}", total_success);
    println!("Failed Requests:          {:>10}", total_errors);
    println!("Total Wall-Clock Time:    {:>10.2} seconds", elapsed.as_secs_f64());
    println!("Average Throughput:       {:>10.1} req/sec", avg_rps);
    println!("Peak Window Throughput:   {:>10.1} req/sec", peak_rps);
    println!("=======================================================");

    Ok(())
}
