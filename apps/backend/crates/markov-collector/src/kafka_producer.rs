use std::collections::BTreeMap;
use std::sync::Arc;
use std::time::Duration;
use chrono::Utc;
use rskafka::client::{
    partition::UnknownTopicHandling,
    producer::{aggregator::RecordAggregator, BatchProducer, BatchProducerBuilder},
    ClientBuilder,
};
use rskafka::record::Record;
use tracing::{error, info};
use markov_core::models::EventRecord;

pub struct KafkaEventProducer {
    producer: Arc<BatchProducer<RecordAggregator>>,
}

impl KafkaEventProducer {
    pub async fn connect(brokers: &str, topic: &str) -> Result<Self, Box<dyn std::error::Error + Send + Sync>> {
        let broker_list: Vec<String> = brokers
            .split(',')
            .map(|s| s.trim().to_string())
            .filter(|s| !s.is_empty())
            .collect();

        let client = ClientBuilder::new(broker_list).build().await?;
        let partition_client = Arc::new(
            client
                .partition_client(topic.to_string(), 0, UnknownTopicHandling::Retry)
                .await?,
        );

        let producer = Arc::new(
            BatchProducerBuilder::new(partition_client)
                .with_linger(Duration::from_millis(15))
                .build(RecordAggregator::new(512 * 1024)),
        );

        info!(brokers = %brokers, topic = %topic, "Connected to Kafka/Redpanda cluster");
        Ok(Self { producer })
    }

    pub fn produce(&self, event: &EventRecord) {
        let payload = match serde_json::to_vec(event) {
            Ok(bytes) => bytes,
            Err(e) => {
                error!(error = %e, "Failed to serialize event for Kafka");
                return;
            }
        };

        let key = event.site_id.clone().into_bytes();
        let record = Record {
            key: Some(key),
            value: Some(payload),
            headers: BTreeMap::new(),
            timestamp: Utc::now(),
        };

        let producer = self.producer.clone();
        tokio::spawn(async move {
            if let Err(e) = producer.produce(record).await {
                error!(error = %e, "Failed to write event record to Kafka partition");
            }
        });
    }
}
