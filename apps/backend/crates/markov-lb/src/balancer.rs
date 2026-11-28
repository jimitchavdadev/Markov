use std::collections::hash_map::DefaultHasher;
use std::hash::{Hash, Hasher};
use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::Arc;

use crate::upstream::UpstreamServer;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum BalancingStrategy {
    RoundRobin,
    LeastConn,
    ConsistentHash,
}

#[derive(Debug, Clone)]
pub struct LoadBalancer {
    pub upstreams: Vec<Arc<UpstreamServer>>,
    rr_counter: Arc<AtomicUsize>,
    strategy: BalancingStrategy,
}

impl LoadBalancer {
    pub fn new(upstreams: Vec<Arc<UpstreamServer>>, strategy: BalancingStrategy) -> Self {
        Self {
            upstreams,
            rr_counter: Arc::new(AtomicUsize::new(0)),
            strategy,
        }
    }

    pub fn select(&self, key: Option<&str>) -> Option<Arc<UpstreamServer>> {
        let healthy: Vec<&Arc<UpstreamServer>> = self
            .upstreams
            .iter()
            .filter(|u| u.is_healthy())
            .collect();

        if healthy.is_empty() {
            return None;
        }

        match self.strategy {
            BalancingStrategy::RoundRobin => {
                let idx = self.rr_counter.fetch_add(1, Ordering::Relaxed) % healthy.len();
                Some(healthy[idx].clone())
            }
            BalancingStrategy::LeastConn => {
                let best = healthy.into_iter().min_by_key(|u| {
                    u.active_conns.load(Ordering::Relaxed)
                })?;
                Some(best.clone())
            }
            BalancingStrategy::ConsistentHash => {
                if let Some(k) = key {
                    let mut hasher = DefaultHasher::new();
                    k.hash(&mut hasher);
                    let idx = (hasher.finish() as usize) % healthy.len();
                    Some(healthy[idx].clone())
                } else {
                    let idx = self.rr_counter.fetch_add(1, Ordering::Relaxed) % healthy.len();
                    Some(healthy[idx].clone())
                }
            }
        }
    }
}
