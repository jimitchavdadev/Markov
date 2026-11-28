use async_trait::async_trait;
use chrono::{DateTime, Utc};
use markov_core::{
    errors::Result,
    models::EventRecord,
    traits::EventRepository,
    MarkovError,
};
use sea_orm::{
    ActiveModelTrait, ColumnTrait, DatabaseConnection, EntityTrait,
    PaginatorTrait, QueryFilter, QueryOrder, QuerySelect, Set,
};

use crate::entities::event;

pub struct SqlEventRepo<'a>(pub &'a DatabaseConnection);

#[async_trait]
impl<'a> EventRepository for SqlEventRepo<'a> {
    async fn insert_batch(&self, events: &[EventRecord]) -> Result<usize> {
        let mut count = 0;
        for e in events {
            let active = event::ActiveModel {
                id: Set(e.id),
                site_id: Set(e.site_id.clone()),
                event_name: Set(e.event_name.clone()),
                anonymous_id: Set(e.anonymous_id.clone()),
                session_id: Set(e.session_id.clone()),
                timestamp: Set(e.timestamp),
                path: Set(e.path.clone()),
                referrer: Set(e.referrer.clone()),
                user_agent: Set(e.user_agent.clone()),
                properties_json: Set(e.properties.to_string()),
            };
            active
                .insert(self.0)
                .await
                .map_err(|err| MarkovError::Storage(err.to_string()))?;
            count += 1;
        }
        Ok(count)
    }

    async fn query_events(
        &self,
        site_id: &str,
        from: DateTime<Utc>,
        to: DateTime<Utc>,
        limit: usize,
    ) -> Result<Vec<EventRecord>> {
        let models = event::Entity::find()
            .filter(event::Column::SiteId.eq(site_id))
            .filter(event::Column::Timestamp.gte(from))
            .filter(event::Column::Timestamp.lte(to))
            .order_by_desc(event::Column::Timestamp)
            .limit(limit as u64)
            .all(self.0)
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?;

        models
            .into_iter()
            .map(|m| {
                let props = serde_json::from_str(&m.properties_json)
                    .unwrap_or(serde_json::Value::Null);
                Ok(EventRecord {
                    id: m.id,
                    site_id: m.site_id,
                    event_name: m.event_name,
                    anonymous_id: m.anonymous_id,
                    session_id: m.session_id,
                    timestamp: m.timestamp,
                    path: m.path,
                    referrer: m.referrer,
                    user_agent: m.user_agent,
                    properties: props,
                })
            })
            .collect()
    }

    async fn storage_size_bytes(&self, site_id: &str) -> Result<u64> {
        let count = event::Entity::find()
            .filter(event::Column::SiteId.eq(site_id))
            .count(self.0)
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
        let rows_to_delete = (excess_bytes / 350) + 1;

        let oldest_ids: Vec<uuid::Uuid> = event::Entity::find()
            .filter(event::Column::SiteId.eq(site_id))
            .order_by_asc(event::Column::Timestamp)
            .limit(rows_to_delete)
            .all(self.0)
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?
            .into_iter()
            .map(|m| m.id)
            .collect();

        let count = oldest_ids.len() as u64;
        event::Entity::delete_many()
            .filter(event::Column::Id.is_in(oldest_ids))
            .exec(self.0)
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?;

        Ok(count)
    }
}
