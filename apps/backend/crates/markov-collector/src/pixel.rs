use axum::{
    extract::{Query, State},
    http::{header, HeaderMap, StatusCode},
    response::IntoResponse,
};
use chrono::Utc;
use serde::Deserialize;
use serde_json::json;
use uuid::Uuid;

use markov_core::models::EventRecord;
use crate::handlers::AppState;

const TRANSPARENT_1X1_GIF: &[u8] = &[
    0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0x01, 0x00, 0x01, 0x00, 0x80, 0x00, 0x00, 0xff, 0xff,
    0xff, 0x00, 0x00, 0x00, 0x21, 0xf9, 0x04, 0x01, 0x00, 0x00, 0x00, 0x00, 0x2c, 0x00, 0x00,
    0x00, 0x00, 0x01, 0x00, 0x01, 0x00, 0x00, 0x02, 0x02, 0x44, 0x01, 0x00, 0x3b,
];

#[derive(Debug, Deserialize)]
pub struct PixelQuery {
    pub site_id: String,
    pub event_name: Option<String>,
    pub path: Option<String>,
    pub referrer: Option<String>,
}

pub async fn track_pixel(
    State(state): State<AppState>,
    headers: HeaderMap,
    Query(params): Query<PixelQuery>,
) -> impl IntoResponse {
    let raw_ip = headers
        .get("x-forwarded-for")
        .and_then(|h| h.to_str().ok())
        .unwrap_or("127.0.0.1");

    let ua = headers
        .get("user-agent")
        .and_then(|h| h.to_str().ok())
        .map(String::from);

    let anon_id = state.anonymizer.anonymize_ip(raw_ip, ua.as_deref());

    let event = EventRecord {
        id: Uuid::new_v4(),
        site_id: params.site_id,
        event_name: params.event_name.unwrap_or_else(|| "pixel_beacon".into()),
        anonymous_id: anon_id,
        session_id: None,
        timestamp: Utc::now(),
        path: params.path,
        referrer: params.referrer,
        user_agent: ua,
        properties: json!({ "source": "pixel_beacon" }),
    };

    if let Some(kafka) = &state.kafka_producer {
        kafka.produce(&event);
    } else {
        let _ = state.buffer.push(event).await;
    }

    (
        StatusCode::OK,
        [
            (header::CONTENT_TYPE, "image/gif"),
            (header::CACHE_CONTROL, "no-cache, no-store, must-revalidate"),
        ],
        TRANSPARENT_1X1_GIF,
    )
}
