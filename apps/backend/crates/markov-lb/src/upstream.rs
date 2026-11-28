use std::sync::atomic::{AtomicBool, AtomicU64, AtomicUsize, Ordering};
use std::sync::Arc;
use serde::Serialize;

#[derive(Debug)]
pub struct UpstreamServer {
    pub id: String,
    pub url: String,
    pub healthy: Arc<AtomicBool>,
    pub active_conns: Arc<AtomicUsize>,
    pub total_requests: Arc<AtomicU64>,
    pub failed_requests: Arc<AtomicU64>,
}

#[derive(Debug, Serialize)]
pub struct UpstreamStats {
    pub id: String,
    pub url: String,
    pub healthy: bool,
    pub active_conns: usize,
    pub total_requests: u64,
    pub failed_requests: u64,
}

impl UpstreamServer {
    pub fn new(id: impl Into<String>, url: impl Into<String>) -> Arc<Self> {
        Arc::new(Self {
            id: id.into(),
            url: url.into(),
            healthy: Arc::new(AtomicBool::new(true)),
            active_conns: Arc::new(AtomicUsize::new(0)),
            total_requests: Arc::new(AtomicU64::new(0)),
            failed_requests: Arc::new(AtomicU64::new(0)),
        })
    }

    pub fn is_healthy(&self) -> bool {
        self.healthy.load(Ordering::Relaxed)
    }

    pub fn set_healthy(&self, val: bool) {
        self.healthy.store(val, Ordering::Relaxed);
    }

    pub fn inc_conns(&self) -> usize {
        self.active_conns.fetch_add(1, Ordering::Relaxed) + 1
    }

    pub fn dec_conns(&self) {
        self.active_conns.fetch_sub(1, Ordering::Relaxed);
    }

    pub fn inc_requests(&self) {
        self.total_requests.fetch_add(1, Ordering::Relaxed);
    }

    pub fn inc_failures(&self) {
        self.failed_requests.fetch_add(1, Ordering::Relaxed);
    }

    pub fn stats(&self) -> UpstreamStats {
        UpstreamStats {
            id: self.id.clone(),
            url: self.url.clone(),
            healthy: self.is_healthy(),
            active_conns: self.active_conns.load(Ordering::Relaxed),
            total_requests: self.total_requests.load(Ordering::Relaxed),
            failed_requests: self.failed_requests.load(Ordering::Relaxed),
        }
    }
}
