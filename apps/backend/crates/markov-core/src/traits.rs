use async_trait::async_trait;
use chrono::{DateTime, Utc};

use crate::errors::Result;
use crate::models::{EventRecord, SiteConfig, TagDefinition};

#[async_trait]
pub trait EventRepository: Send + Sync {
    /// Inserts a batch of events atomically or sequentially.
    async fn insert_batch(&self, events: &[EventRecord]) -> Result<usize>;

    /// Queries events by site and time range.
    async fn query_events(
        &self,
        site_id: &str,
        from: DateTime<Utc>,
        to: DateTime<Utc>,
        limit: usize,
    ) -> Result<Vec<EventRecord>>;

    /// Returns the approximate disk or collection size in bytes.
    async fn storage_size_bytes(&self, site_id: &str) -> Result<u64>;

    /// Enforces size or retention limits (deletes oldest data if over limit).
    async fn enforce_retention(&self, site_id: &str, max_bytes: u64) -> Result<u64>;
}

#[async_trait]
pub trait MetadataRepository: Send + Sync {
    async fn get_site(&self, site_id: &str) -> Result<Option<SiteConfig>>;
    async fn save_site(&self, site: &SiteConfig) -> Result<()>;
    async fn list_tags(&self, site_id: &str) -> Result<Vec<TagDefinition>>;
    async fn save_tag(&self, tag: &TagDefinition) -> Result<()>;
    async fn delete_tag(&self, site_id: &str, tag_id: &str) -> Result<()>;
}
