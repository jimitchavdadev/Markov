use async_trait::async_trait;
use chrono::{DateTime, Utc};
use markov_core::{
    errors::Result,
    models::{EventRecord, SiteConfig, TagDefinition},
    traits::{EventRepository, MetadataRepository},
};
use sea_orm::DatabaseConnection;

use crate::event_repo::SqlEventRepo;
use crate::meta_repo::SqlMetaRepo;

pub struct SqlRepository {
    db: DatabaseConnection,
}

impl SqlRepository {
    pub fn new(db: DatabaseConnection) -> Self {
        Self { db }
    }
}

#[async_trait]
impl EventRepository for SqlRepository {
    async fn insert_batch(&self, events: &[EventRecord]) -> Result<usize> {
        SqlEventRepo(&self.db).insert_batch(events).await
    }

    async fn query_events(
        &self,
        site_id: &str,
        from: DateTime<Utc>,
        to: DateTime<Utc>,
        limit: usize,
    ) -> Result<Vec<EventRecord>> {
        SqlEventRepo(&self.db).query_events(site_id, from, to, limit).await
    }

    async fn storage_size_bytes(&self, site_id: &str) -> Result<u64> {
        SqlEventRepo(&self.db).storage_size_bytes(site_id).await
    }

    async fn enforce_retention(&self, site_id: &str, max_bytes: u64) -> Result<u64> {
        SqlEventRepo(&self.db).enforce_retention(site_id, max_bytes).await
    }
}

#[async_trait]
impl MetadataRepository for SqlRepository {
    async fn get_site(&self, site_id: &str) -> Result<Option<SiteConfig>> {
        SqlMetaRepo(&self.db).get_site(site_id).await
    }

    async fn save_site(&self, site: &SiteConfig) -> Result<()> {
        SqlMetaRepo(&self.db).save_site(site).await
    }

    async fn list_tags(&self, site_id: &str) -> Result<Vec<TagDefinition>> {
        SqlMetaRepo(&self.db).list_tags(site_id).await
    }

    async fn save_tag(&self, tag: &TagDefinition) -> Result<()> {
        SqlMetaRepo(&self.db).save_tag(tag).await
    }

    async fn delete_tag(&self, site_id: &str, tag_id: &str) -> Result<()> {
        SqlMetaRepo(&self.db).delete_tag(site_id, tag_id).await
    }
}
