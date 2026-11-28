use async_trait::async_trait;
use markov_core::{
    errors::Result,
    models::{SiteConfig, TagDefinition},
    traits::MetadataRepository,
    MarkovError,
};
use sea_orm::{
    ColumnTrait, DatabaseConnection, EntityTrait,
    QueryFilter, Set,
};

use crate::entities::{site, tag};

pub struct SqlMetaRepo<'a>(pub &'a DatabaseConnection);

#[async_trait]
impl<'a> MetadataRepository for SqlMetaRepo<'a> {
    async fn get_site(&self, site_id: &str) -> Result<Option<SiteConfig>> {
        let model = site::Entity::find_by_id(site_id)
            .one(self.0)
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?;
        Ok(model.map(|m| SiteConfig {
            site_id: m.site_id,
            name: m.name,
            domain: m.domain,
            created_at: m.created_at,
            rate_limit_per_minute: m.rate_limit_per_minute as u32,
            retention_days: m.retention_days as u32,
        }))
    }

    async fn save_site(&self, s: &SiteConfig) -> Result<()> {
        let active = site::ActiveModel {
            site_id: Set(s.site_id.clone()),
            name: Set(s.name.clone()),
            domain: Set(s.domain.clone()),
            created_at: Set(s.created_at),
            rate_limit_per_minute: Set(s.rate_limit_per_minute as i32),
            retention_days: Set(s.retention_days as i32),
        };
        site::Entity::insert(active)
            .on_conflict(
                sea_orm::sea_query::OnConflict::column(site::Column::SiteId)
                    .update_columns([
                        site::Column::Name,
                        site::Column::Domain,
                        site::Column::RateLimitPerMinute,
                        site::Column::RetentionDays,
                    ])
                    .to_owned(),
            )
            .exec(self.0)
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?;
        Ok(())
    }

    async fn list_tags(&self, site_id: &str) -> Result<Vec<TagDefinition>> {
        let models = tag::Entity::find()
            .filter(tag::Column::SiteId.eq(site_id))
            .all(self.0)
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?;

        models
            .into_iter()
            .map(|m| {
                let trigger = serde_json::from_str(&m.trigger_json)
                    .map_err(|e| MarkovError::Serialization(e.to_string()))?;
                let destination = serde_json::from_str(&m.destination_json)
                    .map_err(|e| MarkovError::Serialization(e.to_string()))?;
                Ok(TagDefinition {
                    tag_id: m.tag_id,
                    site_id: m.site_id,
                    name: m.name,
                    enabled: m.enabled,
                    trigger,
                    destination,
                })
            })
            .collect()
    }

    async fn save_tag(&self, t: &TagDefinition) -> Result<()> {
        let active = tag::ActiveModel {
            tag_id: Set(t.tag_id.clone()),
            site_id: Set(t.site_id.clone()),
            name: Set(t.name.clone()),
            enabled: Set(t.enabled),
            trigger_json: Set(serde_json::to_string(&t.trigger).unwrap_or_default()),
            destination_json: Set(serde_json::to_string(&t.destination).unwrap_or_default()),
        };
        tag::Entity::insert(active)
            .on_conflict(
                sea_orm::sea_query::OnConflict::column(tag::Column::TagId)
                    .update_columns([
                        tag::Column::Name,
                        tag::Column::Enabled,
                        tag::Column::TriggerJson,
                        tag::Column::DestinationJson,
                    ])
                    .to_owned(),
            )
            .exec(self.0)
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?;
        Ok(())
    }

    async fn delete_tag(&self, site_id: &str, tag_id: &str) -> Result<()> {
        tag::Entity::delete_many()
            .filter(tag::Column::SiteId.eq(site_id))
            .filter(tag::Column::TagId.eq(tag_id))
            .exec(self.0)
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?;
        Ok(())
    }
}
