use std::net::SocketAddr;
use std::sync::Arc;
use axum::{routing::{get, post}, Router};
use tower_http::cors::{Any, CorsLayer};
use tracing::info;

use markov_collector::{
    buffer::EventBuffer,
    config::ServerConfig,
    handlers::{collect, health, query_events, stats, AppState},
    tag_handlers::{delete_tag, list_tags, save_tag, site_config},
    IpAnonymizer,
};
use markov_core::traits::{EventRepository, MetadataRepository};
use markov_storage_mongo::MongoRepository;
use markov_storage_sql::{migrations::run_migrations, SqlRepository};
use markov_tag_engine::TagDispatcher;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    tracing_subscriber::fmt::init();
    let config = ServerConfig::from_env();
    info!(config = ?config, "Initializing Markov Collector");

    let anonymizer = Arc::new(IpAnonymizer::new(&config.salt_secret));
    let dispatcher = Arc::new(TagDispatcher::new());

    // Swappable Database initialization: SQL (SeaORM) or NoSQL (MongoDB)
    let (event_repo, meta_repo): (Arc<dyn EventRepository>, Arc<dyn MetadataRepository>) =
        if config.db_type == "mongo" {
            info!("Connecting to MongoDB: {}", config.mongo_url);
            let client = mongodb::Client::with_uri_str(&config.mongo_url).await?;
            let db = client.database(&config.mongo_db_name);
            let repo = Arc::new(MongoRepository::new(db).await?);
            (repo.clone(), repo)
        } else {
            info!("Connecting to SQL Database: {}", config.database_url);
            let conn = sea_orm::Database::connect(&config.database_url).await?;
            run_migrations(&conn).await?;
            let repo = Arc::new(SqlRepository::new(conn));
            (repo.clone(), repo)
        };

    let buffer = Arc::new(EventBuffer::new(
        event_repo.clone(),
        meta_repo.clone(),
        dispatcher,
        config.max_storage_bytes,
    ));

    let kafka_producer = if let Some(brokers) = &config.kafka_brokers {
        match markov_collector::KafkaEventProducer::connect(brokers, &config.kafka_topic).await {
            Ok(p) => Some(Arc::new(p)),
            Err(e) => {
                tracing::warn!(error = %e, "Failed connecting to Kafka, falling back to local buffer");
                None
            }
        }
    } else {
        None
    };

    let state = AppState {
        buffer,
        repo: event_repo,
        metadata: meta_repo,
        anonymizer,
        kafka_producer,
    };

    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    let app = Router::new()
        .route("/health", get(health))
        .route("/api/v1/health", get(health))
        .route("/api/v1/collect", post(collect))
        .route("/api/v1/batch", post(collect))
        .route("/api/v1/pixel", get(markov_collector::pixel::track_pixel))
        .route("/pixel.gif", get(markov_collector::pixel::track_pixel))
        .route("/api/v1/events", get(query_events))
        .route("/api/v1/stats", get(stats))
        .route("/api/v1/tags", get(list_tags).post(save_tag))
        .route("/api/v1/tags/{tag_id}", axum::routing::delete(delete_tag))
        .route("/api/v1/config/{site_id}", get(site_config))
        .layer(cors)
        .with_state(state);

    let addr = SocketAddr::from(([0, 0, 0, 0], config.port));
    info!("Markov Collector listening on http://{}", addr);

    let listener = tokio::net::TcpListener::bind(addr).await?;
    axum::serve(listener, app).await?;

    Ok(())
}
