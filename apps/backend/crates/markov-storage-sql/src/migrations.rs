use sea_orm::{ConnectionTrait, DatabaseConnection, DbBackend, Statement};
use markov_core::MarkovError;

pub async fn run_migrations(db: &DatabaseConnection) -> Result<(), MarkovError> {
    let backend = db.get_database_backend();

    let (events_sql, sites_sql, tags_sql) = match backend {
        DbBackend::Sqlite => (
            r#"CREATE TABLE IF NOT EXISTS events (
                id TEXT PRIMARY KEY,
                site_id TEXT NOT NULL,
                event_name TEXT NOT NULL,
                anonymous_id TEXT NOT NULL,
                session_id TEXT,
                timestamp TEXT NOT NULL,
                path TEXT,
                referrer TEXT,
                user_agent TEXT,
                properties_json TEXT NOT NULL
            );"#,
            r#"CREATE TABLE IF NOT EXISTS sites (
                site_id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                domain TEXT NOT NULL,
                created_at TEXT NOT NULL,
                rate_limit_per_minute INTEGER NOT NULL,
                retention_days INTEGER NOT NULL
            );"#,
            r#"CREATE TABLE IF NOT EXISTS tags (
                tag_id TEXT PRIMARY KEY,
                site_id TEXT NOT NULL,
                name TEXT NOT NULL,
                enabled BOOLEAN NOT NULL,
                trigger_json TEXT NOT NULL,
                destination_json TEXT NOT NULL
            );"#,
        ),
        DbBackend::Postgres => (
            r#"CREATE TABLE IF NOT EXISTS events (
                id UUID PRIMARY KEY,
                site_id VARCHAR(64) NOT NULL,
                event_name VARCHAR(128) NOT NULL,
                anonymous_id VARCHAR(128) NOT NULL,
                session_id VARCHAR(128),
                timestamp TIMESTAMPTZ NOT NULL,
                path TEXT,
                referrer TEXT,
                user_agent TEXT,
                properties_json TEXT NOT NULL
            );"#,
            r#"CREATE TABLE IF NOT EXISTS sites (
                site_id VARCHAR(64) PRIMARY KEY,
                name VARCHAR(128) NOT NULL,
                domain VARCHAR(255) NOT NULL,
                created_at TIMESTAMPTZ NOT NULL,
                rate_limit_per_minute INTEGER NOT NULL,
                retention_days INTEGER NOT NULL
            );"#,
            r#"CREATE TABLE IF NOT EXISTS tags (
                tag_id VARCHAR(64) PRIMARY KEY,
                site_id VARCHAR(64) NOT NULL,
                name VARCHAR(128) NOT NULL,
                enabled BOOLEAN NOT NULL,
                trigger_json TEXT NOT NULL,
                destination_json TEXT NOT NULL
            );"#,
        ),
        _ => return Err(MarkovError::Storage("Unsupported DB backend".into())),
    };

    db.execute(Statement::from_string(backend, events_sql))
        .await
        .map_err(|e| MarkovError::Storage(e.to_string()))?;
    db.execute(Statement::from_string(backend, sites_sql))
        .await
        .map_err(|e| MarkovError::Storage(e.to_string()))?;
    db.execute(Statement::from_string(backend, tags_sql))
        .await
        .map_err(|e| MarkovError::Storage(e.to_string()))?;

    Ok(())
}
