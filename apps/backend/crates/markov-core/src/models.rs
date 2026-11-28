use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use uuid::Uuid;

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct EventRecord {
    pub id: Uuid,
    pub site_id: String,
    pub event_name: String,
    pub anonymous_id: String,
    pub session_id: Option<String>,
    pub timestamp: DateTime<Utc>,
    pub path: Option<String>,
    pub referrer: Option<String>,
    pub user_agent: Option<String>,
    pub properties: Value,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SiteConfig {
    pub site_id: String,
    pub name: String,
    pub domain: String,
    pub created_at: DateTime<Utc>,
    pub rate_limit_per_minute: u32,
    pub retention_days: u32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TagDefinition {
    pub tag_id: String,
    pub site_id: String,
    pub name: String,
    pub enabled: bool,
    pub trigger: TriggerRule,
    pub destination: DestinationConfig,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TriggerRule {
    pub event_name: Option<String>,
    pub property_filters: Vec<PropertyFilter>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PropertyFilter {
    pub key: String,
    pub operator: FilterOperator,
    pub value: Value,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "snake_case")]
pub enum FilterOperator {
    Equals,
    Contains,
    StartsWith,
    EndsWith,
    LessThan,
    GreaterThan,
    InList,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "type", rename_all = "snake_case")]
pub enum DestinationConfig {
    Webhook {
        url: String,
        headers: Option<Value>,
    },
    MetaCapi {
        pixel_id: String,
        access_token: String,
    },
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_filter_operator_serde() {
        let operators = vec![
            (FilterOperator::Equals, "\"equals\""),
            (FilterOperator::Contains, "\"contains\""),
            (FilterOperator::StartsWith, "\"starts_with\""),
            (FilterOperator::EndsWith, "\"ends_with\""),
            (FilterOperator::LessThan, "\"less_than\""),
            (FilterOperator::GreaterThan, "\"greater_than\""),
            (FilterOperator::InList, "\"in_list\""),
        ];

        for (op, expected_json) in operators {
            let serialized = serde_json::to_string(&op).unwrap();
            assert_eq!(serialized, expected_json);
            let deserialized: FilterOperator = serde_json::from_str(&serialized).unwrap();
            assert_eq!(deserialized, op);
        }
    }
}
