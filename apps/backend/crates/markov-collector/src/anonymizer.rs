use blake3::Hasher;

pub struct IpAnonymizer {
    daily_salt: String,
}

impl IpAnonymizer {
    pub fn new(daily_salt: impl Into<String>) -> Self {
        Self {
            daily_salt: daily_salt.into(),
        }
    }

    /// Generates a salted, cryptographically anonymous identifier from client IP.
    /// Raw IP is never stored or logged.
    pub fn anonymize_ip(&self, raw_ip: &str, user_agent: Option<&str>) -> String {
        let mut hasher = Hasher::new();
        hasher.update(self.daily_salt.as_bytes());
        hasher.update(raw_ip.as_bytes());
        if let Some(ua) = user_agent {
            hasher.update(ua.as_bytes());
        }
        let hash = hasher.finalize();
        hash.to_hex()[..16].to_string()
    }
}
