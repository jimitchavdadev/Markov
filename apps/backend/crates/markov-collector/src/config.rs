use std::env;

#[derive(Clone, Debug)]
pub struct ServerConfig {
    pub host: String,
    pub port: u16,
    pub db_type: String, // "sql" or "mongo"
    pub database_url: String,
    pub mongo_url: String,
    pub mongo_db_name: String,
    pub salt_secret: String,
    pub max_storage_bytes: u64, // Default 1GB max limit
    pub kafka_brokers: Option<String>,
    pub kafka_topic: String,
}

impl ServerConfig {
    pub fn from_env() -> Self {
        Self {
            host: env::var("MARKOV_HOST").unwrap_or_else(|_| "0.0.0.0".into()),
            port: env::var("MARKOV_PORT")
                .ok()
                .and_then(|p| p.parse().ok())
                .unwrap_or(8080),
            db_type: env::var("MARKOV_DB_TYPE").unwrap_or_else(|_| "sql".into()),
            database_url: env::var("DATABASE_URL")
                .unwrap_or_else(|_| "sqlite::memory:".into()),
            mongo_url: env::var("MONGO_URL")
                .unwrap_or_else(|_| "mongodb://localhost:27017".into()),
            mongo_db_name: env::var("MONGO_DB_NAME")
                .unwrap_or_else(|_| "markov_analytics".into()),
            salt_secret: env::var("SALT_SECRET")
                .unwrap_or_else(|_| "default_secure_salt_2026".into()),
            max_storage_bytes: env::var("MAX_STORAGE_BYTES")
                .ok()
                .and_then(|b| b.parse().ok())
                .unwrap_or(1024 * 1024 * 1024), // 1 GB ceiling
            kafka_brokers: env::var("MARKOV_KAFKA_BROKERS").ok(),
            kafka_topic: env::var("MARKOV_KAFKA_TOPIC")
                .unwrap_or_else(|_| "markov-events".into()),
        }
    }
}
