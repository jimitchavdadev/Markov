use std::sync::Arc;
use axum::{
    body::Body,
    extract::{Request, State},
    http::{HeaderMap, HeaderValue, StatusCode},
    response::{IntoResponse, Response},
    Json,
};
use bytes::Bytes;
use http_body_util::BodyExt;
use serde_json::json;

use crate::balancer::LoadBalancer;

#[derive(Clone)]
pub struct LbState {
    pub balancer: Arc<LoadBalancer>,
    pub client: reqwest::Client,
}

pub async fn lb_status(State(state): State<LbState>) -> impl IntoResponse {
    let stats: Vec<_> = state.balancer.upstreams.iter().map(|u| u.stats()).collect();
    let healthy_count = stats.iter().filter(|s| s.healthy).count();
    let total_routed: u64 = stats.iter().map(|s| s.total_requests).sum();

    (
        StatusCode::OK,
        Json(json!({
            "service": "markov-native-lb",
            "upstreams_total": stats.len(),
            "upstreams_healthy": healthy_count,
            "total_requests_routed": total_routed,
            "upstreams": stats,
        })),
    )
}

pub async fn proxy_handler(
    State(state): State<LbState>,
    headers: HeaderMap,
    req: Request,
) -> Result<Response, (StatusCode, String)> {
    let site_key = headers
        .get("x-site-id")
        .and_then(|v| v.to_str().ok());

    let upstream = state.balancer.select(site_key).ok_or_else(|| {
        (
            StatusCode::SERVICE_UNAVAILABLE,
            "No healthy upstream collector available".to_string(),
        )
    })?;

    upstream.inc_conns();
    upstream.inc_requests();

    let method = req.method().clone();
    let uri = req.uri().clone();
    let path_and_query = uri.path_and_query().map(|pq| pq.as_str()).unwrap_or("/");
    let target_url = format!("{}{}", upstream.url, path_and_query);

    let body_bytes = req
        .into_body()
        .collect()
        .await
        .map_err(|e| (StatusCode::BAD_REQUEST, e.to_string()))?
        .to_bytes();

    let mut forward_req = state.client.request(method, &target_url);
    for (name, value) in &headers {
        if name != "host" {
            forward_req = forward_req.header(name, value);
        }
    }
    forward_req = forward_req.body(body_bytes);

    let resp = match forward_req.send().await {
        Ok(r) => r,
        Err(err) => {
            upstream.dec_conns();
            upstream.inc_failures();
            return Err((StatusCode::BAD_GATEWAY, format!("Upstream forwarding error: {err}")));
        }
    };

    upstream.dec_conns();

    let status = StatusCode::from_u16(resp.status().as_u16()).unwrap_or(StatusCode::OK);
    let mut response_headers = HeaderMap::new();
    for (name, val) in resp.headers() {
        if let Ok(v) = HeaderValue::from_bytes(val.as_bytes()) {
            response_headers.insert(name.clone(), v);
        }
    }

    let bytes = resp
        .bytes()
        .await
        .unwrap_or_else(|_| Bytes::new());

    let mut response = Response::new(Body::from(bytes));
    *response.status_mut() = status;
    *response.headers_mut() = response_headers;

    Ok(response)
}
