use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub enum VisType {
    SingleValue,
    Table,
    Line,
    Column,
    Bar,
    Area,
    Pie,
    Funnel,
    Scatter,
    GeoMap,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TileLayout {
    pub x: u32,
    pub y: u32,
    pub width: u32,
    pub height: u32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TableCalculation {
    pub name: String,
    pub label: String,
    pub formula: String,
    pub format: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LookerTile {
    pub id: String,
    pub title: String,
    pub explore: String,
    pub dimensions: Vec<String>,
    pub measures: Vec<String>,
    pub filters: std::collections::HashMap<String, String>,
    pub table_calculations: Vec<TableCalculation>,
    pub vis_type: VisType,
    pub layout: TileLayout,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DashboardFilter {
    pub id: String,
    pub title: String,
    pub field: String,
    pub default_value: Option<String>,
    pub is_cross_filter: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AlertRule {
    pub id: String,
    pub title: String,
    pub tile_id: String,
    pub condition: String,
    pub threshold: f64,
    pub channels: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DeliverySchedule {
    pub id: String,
    pub title: String,
    pub cron_expression: String,
    pub format: String,
    pub recipients: Vec<String>,
}
