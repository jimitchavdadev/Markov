use std::sync::Arc;
use axum::{
    extract::{Query, State},
    http::{HeaderMap, StatusCode},
    response::IntoResponse,
    Json,
};
use chrono::Utc;
use serde::Deserialize;
use serde_json::json;
use uuid::Uuid;

use markov_core::models::EventRecord;
use markov_core::traits::{EventRepository, MetadataRepository};

use crate::anonymizer::IpAnonymizer;
use crate::buffer::EventBuffer;

#[derive(Clone)]
pub struct AppState {
    pub buffer: Arc<EventBuffer>,
    pub repo: Arc<dyn EventRepository>,
    pub metadata: Arc<dyn MetadataRepository>,
    pub anonymizer: Arc<IpAnonymizer>,
    pub kafka_producer: Option<Arc<crate::kafka_producer::KafkaEventProducer>>,
}

#[derive(Debug, Deserialize)]
#[serde(untagged)]
pub enum IngestPayload {
    Single(SingleEventPayload),
    Batch(Vec<SingleEventPayload>),
}

#[derive(Debug, Deserialize)]
pub struct SingleEventPayload {
    pub site_id: String,
    pub event_name: String,
    pub anonymous_id: Option<String>,
    pub session_id: Option<String>,
    pub path: Option<String>,
    pub referrer: Option<String>,
    pub properties: Option<serde_json::Value>,
}

#[derive(Debug, Deserialize)]
pub struct QueryParams {
    pub site_id: String,
    pub limit: Option<usize>,
}

pub async fn health() -> impl IntoResponse {
    (StatusCode::OK, Json(json!({ "status": "ok", "service": "markov-collector" })))
}

pub async fn collect(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(payload): Json<IngestPayload>,
) -> impl IntoResponse {
    let raw_ip = headers
        .get("x-forwarded-for")
        .and_then(|h| h.to_str().ok())
        .unwrap_or("127.0.0.1");

    let ua = headers
        .get("user-agent")
        .and_then(|h| h.to_str().ok())
        .map(String::from);

    let items = match payload {
        IngestPayload::Single(item) => vec![item],
        IngestPayload::Batch(items) => items,
    };

    let total = items.len();
    let stream_dest = if state.kafka_producer.is_some() { "kafka" } else { "memory" };

    for item in items {
        let anon_id = item.anonymous_id.unwrap_or_else(|| {
            state.anonymizer.anonymize_ip(raw_ip, ua.as_deref())
        });

        let event = EventRecord {
            id: Uuid::new_v4(),
            site_id: item.site_id,
            event_name: item.event_name,
            anonymous_id: anon_id,
            session_id: item.session_id,
            timestamp: Utc::now(),
            path: item.path,
            referrer: item.referrer,
            user_agent: ua.clone(),
            properties: item.properties.unwrap_or_else(|| json!({})),
        };

        if let Some(kafka) = &state.kafka_producer {
            kafka.produce(&event);
        } else if state.buffer.push(event).await.is_err() {
            return (StatusCode::SERVICE_UNAVAILABLE, "Buffer full").into_response();
        }
    }

    (
        StatusCode::ACCEPTED,
        Json(json!({
            "status": "queued",
            "count": total,
            "stream": stream_dest
        })),
    )
        .into_response()
}

pub async fn query_events(
    State(state): State<AppState>,
    Query(params): Query<QueryParams>,
) -> impl IntoResponse {
    let limit = params.limit.unwrap_or(100).min(500);
    let from = Utc::now() - chrono::Duration::days(30);
    let to = Utc::now();

    match state.repo.query_events(&params.site_id, from, to, limit).await {
        Ok(events) => (StatusCode::OK, Json(events)).into_response(),
        Err(e) => (StatusCode::INTERNAL_SERVER_ERROR, e.to_string()).into_response(),
    }
}

pub async fn stats(
    State(state): State<AppState>,
    Query(params): Query<QueryParams>,
) -> impl IntoResponse {
    let size_bytes = state.repo.storage_size_bytes(&params.site_id).await.unwrap_or(0);
    let from = Utc::now() - chrono::Duration::days(30);
    let total_events = state.repo.query_events(&params.site_id, from, Utc::now(), 500).await.map(|e| e.len()).unwrap_or(0);

    (
        StatusCode::OK,
        Json(json!({
            "site_id": params.site_id,
            "total_events": total_events,
            "buffer_queued": 0,
            "uptime_seconds": 360,
            "db_type": "sql",
            "storage_size_bytes": size_bytes,
            "storage_size_mb": (size_bytes as f64) / (1024.0 * 1024.0),
            "storage_limit_mb": 1024.0
        })),
    )
        .into_response()
}
