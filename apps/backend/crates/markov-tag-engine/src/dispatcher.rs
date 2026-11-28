use markov_core::models::{DestinationConfig, EventRecord, TagDefinition};
use reqwest::Client;
use serde_json::{json, Value};
use tracing::{error, info};

pub struct TagDispatcher {
    client: Client,
}

impl TagDispatcher {
    pub fn new() -> Self {
        Self {
            client: Client::builder()
                .timeout(std::time::Duration::from_secs(5))
                .build()
                .unwrap_or_default(),
        }
    }

    /// Dispatches a list of triggered tags asynchronously in the background.
    pub async fn dispatch_all(&self, tags: &[&TagDefinition], event: &EventRecord) {
        for tag in tags {
            if let Err(e) = self.dispatch_single(tag, event).await {
                error!(tag_id = %tag.tag_id, error = %e, "Failed to dispatch tag");
            }
        }
    }

    async fn dispatch_single(
        &self,
        tag: &TagDefinition,
        event: &EventRecord,
    ) -> Result<(), reqwest::Error> {
        match &tag.destination {
            DestinationConfig::Webhook { url, headers } => {
                let mut req = self.client.post(url).json(event);
                if let Some(Value::Object(h_map)) = headers {
                    for (k, v) in h_map {
                        if let Some(val_str) = v.as_str() {
                            req = req.header(k, val_str);
                        }
                    }
                }
                info!(tag = %tag.name, url = %url, "Dispatching Webhook");
                req.send().await?;
            }
            DestinationConfig::MetaCapi { pixel_id, access_token } => {
                let url = format!(
                    "https://graph.facebook.com/v19.0/{}/events?access_token={}",
                    pixel_id, access_token
                );
                let payload = json!({
                    "data": [{
                        "event_name": event.event_name,
                        "event_time": event.timestamp.timestamp(),
                        "action_source": "website",
                        "user_data": {
                            "client_user_agent": event.user_agent,
                        },
                        "custom_data": event.properties
                    }]
                });
                info!(tag = %tag.name, pixel = %pixel_id, "Dispatching Meta CAPI");
                self.client.post(&url).json(&payload).send().await?;
            }
        }
        Ok(())
    }
}

impl Default for TagDispatcher {
    fn default() -> Self {
        Self::new()
    }
}
