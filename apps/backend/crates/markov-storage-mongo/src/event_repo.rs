use async_trait::async_trait;
use chrono::{DateTime, Utc};
use futures::StreamExt;
use mongodb::bson::doc;
use mongodb::options::FindOptions;

use markov_core::{
    errors::Result,
    models::EventRecord,
    traits::EventRepository,
    MarkovError,
};

use crate::models::MongoEventDocument;
use crate::repository::MongoRepository;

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
        let cmd = doc! { "collStats": "events" };
        let res = self.db.run_command(cmd).await;
        if let Ok(stats) = res {
            if let Ok(size) = stats.get_i64("size") {
                return Ok(size as u64);
            }
        }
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
