//! Markov Core domain types, repository traits, and error definitions.

pub mod errors;
pub mod models;
pub mod traits;

pub use errors::MarkovError;
pub use models::*;
pub use traits::*;
