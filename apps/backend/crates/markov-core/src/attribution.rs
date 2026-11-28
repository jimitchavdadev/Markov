use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum AttributionModel {
    DataDriven,
    LastClick,
    FirstClick,
    Linear,
    PositionBased,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Touchpoint {
    pub channel: String,
    pub campaign: Option<String>,
    pub timestamp: DateTime<Utc>,
    pub credit: f64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ConversionPath {
    pub path_id: String,
    pub conversion_event: String,
    pub revenue: f64,
    pub touchpoints: Vec<Touchpoint>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AttributionComparison {
    pub channel: String,
    pub model_a_credit: f64,
    pub model_b_credit: f64,
    pub delta_percentage: f64,
    pub conversions: u64,
    pub revenue: f64,
}
