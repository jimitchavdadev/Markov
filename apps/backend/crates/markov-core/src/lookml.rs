use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub enum DimensionType {
    String,
    Number,
    Date,
    Time,
    Boolean,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub enum MeasureType {
    Count,
    Sum,
    Average,
    Min,
    Max,
    CountDistinct,
    PercentOfTotal,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LookmlDimension {
    pub name: String,
    pub dimension_type: DimensionType,
    pub sql_expression: String,
    pub description: Option<String>,
    pub primary_key: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LookmlMeasure {
    pub name: String,
    pub measure_type: MeasureType,
    pub sql_expression: String,
    pub description: Option<String>,
    pub drill_fields: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LookmlView {
    pub name: String,
    pub sql_table_name: String,
    pub dimensions: Vec<LookmlDimension>,
    pub measures: Vec<LookmlMeasure>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub enum JoinType {
    LeftOuter,
    Inner,
    FullOuter,
    Cross,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub enum Relationship {
    ManyToOne,
    OneToOne,
    OneToMany,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LookmlJoin {
    pub from_view: String,
    pub join_type: JoinType,
    pub relationship: Relationship,
    pub sql_on: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LookmlExplore {
    pub name: String,
    pub base_view: String,
    pub joins: Vec<LookmlJoin>,
    pub description: Option<String>,
}
