use thiserror::Error;

#[derive(Error, Debug)]
pub enum MarkovError {
    #[error("Storage error: {0}")]
    Storage(String),

    #[error("Entity not found: {0}")]
    NotFound(String),

    #[error("Invalid event payload: {0}")]
    Validation(String),

    #[error("Rate limit exceeded for client")]
    RateLimited,

    #[error("Authentication failed: {0}")]
    Auth(String),

    #[error("Serialization error: {0}")]
    Serialization(String),
}

pub type Result<T> = std::result::Result<T, MarkovError>;
