use std::sync::Arc;
use std::time::Duration;
use tokio::sync::mpsc::{self, Sender};
use tokio::time::interval;
use tracing::{error, info};

use markov_core::models::EventRecord;
use markov_core::traits::{EventRepository, MetadataRepository};
use markov_tag_engine::{TagDispatcher, TagEvaluator};

pub struct EventBuffer {
    tx: Sender<EventRecord>,
}

impl EventBuffer {
    pub fn new(
        repo: Arc<dyn EventRepository>,
        metadata: Arc<dyn MetadataRepository>,
        dispatcher: Arc<TagDispatcher>,
        max_storage_bytes: u64,
    ) -> Self {
        let (tx, mut rx) = mpsc::channel::<EventRecord>(10_000);

        tokio::spawn(async move {
            let mut batch = Vec::with_capacity(500);
            let mut ticker = interval(Duration::from_millis(1000));

            loop {
                tokio::select! {
                    Some(event) = rx.recv() => {
                        // 1. Evaluate server-side tags in memory
                        if let Ok(tags) = metadata.list_tags(&event.site_id).await {
                            let triggered = TagEvaluator::evaluate_tags(&tags, &event);
                            if !triggered.is_empty() {
                                dispatcher.dispatch_all(&triggered, &event).await;
                            }
                        }

                        // 2. Queue for storage batch insertion
                        batch.push(event);
                        if batch.len() >= 500 {
                            Self::flush_batch(&repo, &mut batch, max_storage_bytes).await;
                        }
                    }
                    _ = ticker.tick() => {
                        if !batch.is_empty() {
                            Self::flush_batch(&repo, &mut batch, max_storage_bytes).await;
                        }
                    }
                }
            }
        });

        Self { tx }
    }

    pub async fn push(&self, event: EventRecord) -> Result<(), markov_core::MarkovError> {
        self.tx
            .send(event)
            .await
            .map_err(|_| markov_core::MarkovError::Storage("Buffer full".into()))
    }

    async fn flush_batch(
        repo: &Arc<dyn EventRepository>,
        batch: &mut Vec<EventRecord>,
        max_bytes: u64,
    ) {
        if let Err(e) = repo.insert_batch(batch).await {
            error!(error = %e, "Failed to flush event batch to repository");
        } else {
            info!(count = batch.len(), "Successfully flushed event batch to storage");
            // Check storage size and enforce 1GB retention limit
            if let Some(first) = batch.first() {
                let _ = repo.enforce_retention(&first.site_id, max_bytes).await;
            }
        }
        batch.clear();
    }
}
