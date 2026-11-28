use serde::{Deserialize, Serialize};
use std::collections::HashMap;

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub enum LlmProviderType {
    Groq,
    OpenAi,
    Anthropic,
    Gemini,
    Ollama,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LlmConfig {
    pub provider: LlmProviderType,
    pub api_key: String,
    pub model: String,
    pub endpoint: Option<String>,
    pub temperature: f32,
    pub max_tokens: u32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NlQueryRequest {
    pub prompt: String,
    pub explore_context: Option<String>,
    pub provider_config: Option<LlmConfig>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GeneratedExploreQuery {
    pub explore: String,
    pub dimensions: Vec<String>,
    pub measures: Vec<String>,
    pub filters: HashMap<String, String>,
    pub sorts: Vec<String>,
    pub limit: u32,
    pub sql_generated: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NlAnalysisResponse {
    pub summary: String,
    pub query: GeneratedExploreQuery,
    pub suggested_vis_type: String,
    pub table_calculations: Vec<String>,
    pub insights: Vec<String>,
    pub raw_llm_reasoning: Option<String>,
}
