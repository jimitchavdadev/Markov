use std::net::SocketAddr;
use std::sync::Arc;
use std::time::Duration;
use axum::{routing::{any, get}, Router};
use tower_http::cors::{Any, CorsLayer};
use tracing::info;

use markov_lb::{
    balancer::{BalancingStrategy, LoadBalancer},
    health::spawn_health_checker,
    proxy::{lb_status, proxy_handler, LbState},
    upstream::UpstreamServer,
};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    tracing_subscriber::fmt::init();

    let port: u16 = std::env::var("MARKOV_LB_PORT")
        .unwrap_or_else(|_| "8080".into())
        .parse()
        .unwrap_or(8080);

    let upstreams_raw = std::env::var("MARKOV_UPSTREAMS")
        .unwrap_or_else(|_| "http://127.0.0.1:8081,http://127.0.0.1:8082".into());

    let strategy_raw = std::env::var("MARKOV_LB_STRATEGY")
        .unwrap_or_else(|_| "round_robin".into());

    let strategy = match strategy_raw.to_lowercase().as_str() {
        "least_conn" => BalancingStrategy::LeastConn,
        "consistent_hash" => BalancingStrategy::ConsistentHash,
        _ => BalancingStrategy::RoundRobin,
    };

    let upstreams: Vec<Arc<UpstreamServer>> = upstreams_raw
        .split(',')
        .map(|s| s.trim())
        .filter(|s| !s.is_empty())
        .enumerate()
        .map(|(i, url)| UpstreamServer::new(format!("worker-{}", i + 1), url))
        .collect();

    info!(strategy = ?strategy, upstreams = ?upstreams.iter().map(|u| &u.url).collect::<Vec<_>>(), "Initializing Markov Native Load Balancer");

    let balancer = Arc::new(LoadBalancer::new(upstreams.clone(), strategy));

    // High performance connection pool with keep-alive
    let client = reqwest::Client::builder()
        .pool_idle_timeout(Some(Duration::from_secs(90)))
        .pool_max_idle_per_host(256)
        .tcp_nodelay(true)
        .build()?;

    spawn_health_checker(upstreams, Duration::from_millis(1500), client.clone());

    let state = LbState { balancer, client };

    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    let app = Router::new()
        .route("/lb/status", get(lb_status))
        .fallback(any(proxy_handler))
        .layer(cors)
        .with_state(state);

    let addr = SocketAddr::from(([0, 0, 0, 0], port));
    info!("Markov Native Load Balancer running on http://{}", addr);

    let listener = tokio::net::TcpListener::bind(addr).await?;
    axum::serve(listener, app).await?;

    Ok(())
}
