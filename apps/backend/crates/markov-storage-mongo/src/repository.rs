use mongodb::{
    bson::doc,
    options::IndexOptions,
    Collection, Database, IndexModel,
};

use markov_core::errors::Result;
use markov_core::models::{SiteConfig, TagDefinition};
use crate::models::MongoEventDocument;

#[derive(Clone)]
pub struct MongoRepository {
    pub(crate) db: Database,
    pub(crate) events: Collection<MongoEventDocument>,
    pub(crate) sites: Collection<SiteConfig>,
    pub(crate) tags: Collection<TagDefinition>,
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
