use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use uuid::Uuid;

use markov_core::models::EventRecord;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MongoEventDocument {
    pub _id: String,
    pub id: Uuid,
    pub site_id: String,
    pub event_name: String,
    pub anonymous_id: String,
    pub session_id: Option<String>,
    pub timestamp: DateTime<Utc>,
    pub path: Option<String>,
    pub referrer: Option<String>,
    pub user_agent: Option<String>,
    pub properties: serde_json::Value,
}

impl From<&EventRecord> for MongoEventDocument {
    fn from(e: &EventRecord) -> Self {
        Self {
            _id: e.id.to_string(),
            id: e.id,
            site_id: e.site_id.clone(),
            event_name: e.event_name.clone(),
            anonymous_id: e.anonymous_id.clone(),
            session_id: e.session_id.clone(),
            timestamp: e.timestamp,
            path: e.path.clone(),
            referrer: e.referrer.clone(),
            user_agent: e.user_agent.clone(),
            properties: e.properties.clone(),
        }
    }
}

impl From<MongoEventDocument> for EventRecord {
    fn from(d: MongoEventDocument) -> Self {
        Self {
            id: d.id,
            site_id: d.site_id,
            event_name: d.event_name,
            anonymous_id: d.anonymous_id,
            session_id: d.session_id,
            timestamp: d.timestamp,
            path: d.path,
            referrer: d.referrer,
            user_agent: d.user_agent,
            properties: d.properties,
        }
    }
}
