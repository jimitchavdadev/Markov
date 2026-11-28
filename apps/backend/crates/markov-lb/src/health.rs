use std::sync::Arc;
use std::time::Duration;
use tracing::{debug, warn};

use crate::upstream::UpstreamServer;

pub fn spawn_health_checker(
    upstreams: Vec<Arc<UpstreamServer>>,
    interval: Duration,
    client: reqwest::Client,
) {
    tokio::spawn(async move {
        loop {
            tokio::time::sleep(interval).await;
            for server in &upstreams {
                let check_url = format!("{}/api/v1/health", server.url);
                match client.get(&check_url).timeout(Duration::from_millis(800)).send().await {
                    Ok(res) if res.status().is_success() => {
                        if !server.is_healthy() {
                            server.set_healthy(true);
                            debug!(upstream = %server.id, "Upstream recovered and marked healthy");
                        }
                    }
                    _ => {
                        if server.is_healthy() {
                            server.set_healthy(false);
                            warn!(upstream = %server.id, "Upstream health check failed, marking offline");
                        }
                    }
                }
            }
        }
    });
}
