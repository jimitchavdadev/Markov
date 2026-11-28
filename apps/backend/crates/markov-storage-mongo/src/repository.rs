use async_trait::async_trait;
use chrono::{DateTime, Utc};
use futures::StreamExt;
use mongodb::{
    bson::doc,
    options::{FindOptions, IndexOptions},
    Collection, Database, IndexModel,
};

use markov_core::{
    errors::Result,
    models::{EventRecord, SiteConfig, TagDefinition},
    traits::{EventRepository, MetadataRepository},
    MarkovError,
};

use crate::models::MongoEventDocument;

pub struct MongoRepository {
    db: Database,
    events: Collection<MongoEventDocument>,
    sites: Collection<SiteConfig>,
    tags: Collection<TagDefinition>,
}

impl MongoRepository {
    pub async fn new(db: Database) -> Result<Self> {
        let events = db.collection::<MongoEventDocument>("events");
        let sites = db.collection::<SiteConfig>("sites");
        let tags = db.collection::<TagDefinition>("tags");

        // 1. Create index on (site_id, timestamp)
        let idx = IndexModel::builder()
            .keys(doc! { "site_id": 1, "timestamp": -1 })
            .build();
        let _ = events.create_index(idx).await;

        // 2. TTL index to enforce 30-day automatic retention (< 1GB limit)
        let ttl_idx = IndexModel::builder()
            .keys(doc! { "timestamp": 1 })
            .options(
                IndexOptions::builder()
                    .expire_after(std::time::Duration::from_secs(30 * 86400))
                    .build(),
            )
            .build();
        let _ = events.create_index(ttl_idx).await;

        Ok(Self { db, events, sites, tags })
    }
}

#[async_trait]
impl EventRepository for MongoRepository {
    async fn insert_batch(&self, events: &[EventRecord]) -> Result<usize> {
        if events.is_empty() {
            return Ok(0);
        }
        let docs: Vec<MongoEventDocument> = events.iter().map(Into::into).collect();
        let result = self
            .events
            .insert_many(docs)
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?;
        Ok(result.inserted_ids.len())
    }

    async fn query_events(
        &self,
        site_id: &str,
        from: DateTime<Utc>,
        to: DateTime<Utc>,
        limit: usize,
    ) -> Result<Vec<EventRecord>> {
        let filter = doc! {
            "site_id": site_id,
            "timestamp": {
                "$gte": from.to_rfc3339(),
                "$lte": to.to_rfc3339(),
            }
        };
        let options = FindOptions::builder()
            .sort(doc! { "timestamp": -1 })
            .limit(limit as i64)
            .build();

        let mut cursor = self
            .events
            .find(filter)
            .with_options(options)
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?;

        let mut results = Vec::new();
        while let Some(doc_res) = cursor.next().await {
            let doc = doc_res.map_err(|e| MarkovError::Storage(e.to_string()))?;
            results.push(doc.into());
        }
        Ok(results)
    }

    async fn storage_size_bytes(&self, _site_id: &str) -> Result<u64> {
        // Run collStats to fetch exact size
        let cmd = doc! { "collStats": "events" };
        let res = self.db.run_command(cmd).await;
        if let Ok(stats) = res {
            if let Ok(size) = stats.get_i64("size") {
                return Ok(size as u64);
            }
        }
        // Fallback estimate
        let count = self
            .events
            .estimated_document_count()
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?;
        Ok(count * 350)
    }

    async fn enforce_retention(&self, site_id: &str, max_bytes: u64) -> Result<u64> {
        let current_size = self.storage_size_bytes(site_id).await?;
        if current_size <= max_bytes {
            return Ok(0);
        }
        let excess_bytes = current_size - max_bytes;
        let docs_to_delete = (excess_bytes / 350) + 1;

        let find_opts = FindOptions::builder()
            .sort(doc! { "timestamp": 1 })
            .limit(docs_to_delete as i64)
            .projection(doc! { "_id": 1 })
            .build();

        let mut cursor = self
            .events
            .find(doc! { "site_id": site_id })
            .with_options(find_opts)
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?;

        let mut ids = Vec::new();
        while let Some(res) = cursor.next().await {
            if let Ok(doc) = res {
                ids.push(doc._id);
            }
        }

        let count = ids.len() as u64;
        let _ = self
            .events
            .delete_many(doc! { "_id": { "$in": ids } })
            .await;
        Ok(count)
    }
}

#[async_trait]
impl MetadataRepository for MongoRepository {
    async fn get_site(&self, site_id: &str) -> Result<Option<SiteConfig>> {
        self.sites
            .find_one(doc! { "site_id": site_id })
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))
    }

    async fn save_site(&self, site: &SiteConfig) -> Result<()> {
        let filter = doc! { "site_id": &site.site_id };
        let opts = mongodb::options::ReplaceOptions::builder().upsert(true).build();
        self.sites
            .replace_one(filter, site)
            .with_options(opts)
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?;
        Ok(())
    }

    async fn list_tags(&self, site_id: &str) -> Result<Vec<TagDefinition>> {
        let mut cursor = self
            .tags
            .find(doc! { "site_id": site_id })
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?;
        let mut results = Vec::new();
        while let Some(res) = cursor.next().await {
            results.push(res.map_err(|e| MarkovError::Storage(e.to_string()))?);
        }
        Ok(results)
    }

    async fn save_tag(&self, tag: &TagDefinition) -> Result<()> {
        let filter = doc! { "tag_id": &tag.tag_id };
        let opts = mongodb::options::ReplaceOptions::builder().upsert(true).build();
        self.tags
            .replace_one(filter, tag)
            .with_options(opts)
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?;
        Ok(())
    }
}
