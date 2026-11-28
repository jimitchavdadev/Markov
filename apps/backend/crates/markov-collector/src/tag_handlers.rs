use axum::{
    extract::{Path, Query, State},
    http::StatusCode,
    response::IntoResponse,
    Json,
};
use serde::{Deserialize, Serialize};
use serde_json::json;
use uuid::Uuid;

use markov_core::models::{DestinationConfig, PropertyFilter, TagDefinition, TriggerRule};
use crate::handlers::{AppState, QueryParams};

#[derive(Debug, Deserialize, Serialize)]
pub struct TagPayload {
    pub tag_id: Option<String>,
    pub site_id: String,
    pub name: String,
    pub enabled: Option<bool>,
    pub trigger_event: String,
    pub destination_type: String,
    pub endpoint_url: Option<String>,
    pub property_filters: Option<Vec<PropertyFilter>>,
}

pub async fn list_tags(
    State(state): State<AppState>,
    Query(params): Query<QueryParams>,
) -> impl IntoResponse {
    match state.metadata.list_tags(&params.site_id).await {
        Ok(tags) => (StatusCode::OK, Json(tags)).into_response(),
        Err(e) => (StatusCode::INTERNAL_SERVER_ERROR, e.to_string()).into_response(),
    }
}

pub async fn save_tag(
    State(state): State<AppState>,
    Json(payload): Json<TagPayload>,
) -> impl IntoResponse {
    let tag_id = payload.tag_id.unwrap_or_else(|| Uuid::new_v4().to_string());
    let destination = match payload.destination_type.as_str() {
        "meta_capi" => DestinationConfig::MetaCapi {
            pixel_id: "default_pixel".into(),
            access_token: "token_mock".into(),
        },
        _ => DestinationConfig::Webhook {
            url: payload.endpoint_url.unwrap_or_default(),
            headers: None,
        },
    };

    let tag = TagDefinition {
        tag_id: tag_id.clone(),
        site_id: payload.site_id,
        name: payload.name,
        enabled: payload.enabled.unwrap_or(true),
        trigger: TriggerRule {
            event_name: Some(payload.trigger_event),
            property_filters: payload.property_filters.unwrap_or_default(),
        },
        destination,
    };

    match state.metadata.save_tag(&tag).await {
        Ok(()) => (StatusCode::CREATED, Json(json!({ "status": "saved", "tag_id": tag_id }))).into_response(),
        Err(e) => (StatusCode::INTERNAL_SERVER_ERROR, e.to_string()).into_response(),
    }
}

pub async fn delete_tag(
    State(state): State<AppState>,
    Path(tag_id): Path<String>,
    Query(params): Query<QueryParams>,
) -> impl IntoResponse {
    match state.metadata.delete_tag(&params.site_id, &tag_id).await {
        Ok(()) => (StatusCode::OK, Json(json!({ "status": "deleted", "tag_id": tag_id }))).into_response(),
        Err(e) => (StatusCode::INTERNAL_SERVER_ERROR, e.to_string()).into_response(),
    }
}

pub async fn site_config(
    State(state): State<AppState>,
    Path(site_id): Path<String>,
) -> impl IntoResponse {
    let tags = state.metadata.list_tags(&site_id).await.unwrap_or_default();
    let site = state.metadata.get_site(&site_id).await.unwrap_or(None);

    (
        StatusCode::OK,
        Json(json!({
            "site_id": site_id,
            "site": site,
            "active_tags_count": tags.iter().filter(|t| t.enabled).count(),
            "tags": tags,
        })),
    )
        .into_response()
}
