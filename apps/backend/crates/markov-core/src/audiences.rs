use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum AudienceType {
    RuleBased,
    Predictive,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum PredictiveModelType {
    PurchaseProbability,
    ChurnRisk,
    RevenuePrediction,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AudienceDefinition {
    pub id: String,
    pub name: String,
    pub description: String,
    pub audience_type: AudienceType,
    pub predictive_model: Option<PredictiveModelType>,
    pub member_count: u64,
    pub membership_duration_days: u32,
    pub created_at: DateTime<Utc>,
}
