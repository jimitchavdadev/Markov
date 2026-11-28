use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum ExplorationType {
    FreeForm,
    Funnel,
    Path,
    SegmentOverlap,
    Cohort,
    UserLifetime,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct FunnelStep {
    pub step_index: u32,
    pub name: String,
    pub event_name: String,
    pub user_count: u64,
    pub dropoff_count: u64,
    pub completion_rate: f64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CohortCell {
    pub cohort_date: String,
    pub initial_size: u64,
    pub period_index: u32,
    pub active_users: u64,
    pub retention_rate: f64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SegmentOverlapResult {
    pub segment_a: String,
    pub segment_b: String,
    pub segment_c: Option<String>,
    pub overlap_count: u64,
    pub overlap_percentage: f64,
}
