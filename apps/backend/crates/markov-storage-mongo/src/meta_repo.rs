use async_trait::async_trait;
use futures::StreamExt;
use mongodb::bson::doc;

use markov_core::{
    errors::Result,
    models::{SiteConfig, TagDefinition},
    traits::MetadataRepository,
    MarkovError,
};

use crate::repository::MongoRepository;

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

    async fn delete_tag(&self, site_id: &str, tag_id: &str) -> Result<()> {
        let filter = doc! { "site_id": site_id, "tag_id": tag_id };
        self.tags
            .delete_one(filter)
            .await
            .map_err(|e| MarkovError::Storage(e.to_string()))?;
        Ok(())
    }
}
