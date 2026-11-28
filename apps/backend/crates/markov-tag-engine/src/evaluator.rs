use markov_core::models::{
    EventRecord, FilterOperator, PropertyFilter, TagDefinition, TriggerRule,
};
use serde_json::Value;

pub struct TagEvaluator;

impl TagEvaluator {
    pub fn evaluate_tags<'a>(
        tags: &'a [TagDefinition],
        event: &EventRecord,
    ) -> Vec<&'a TagDefinition> {
        tags.iter()
            .filter(|t| t.enabled && Self::matches_trigger(&t.trigger, event))
            .collect()
    }

    pub fn matches_trigger(trigger: &TriggerRule, event: &EventRecord) -> bool {
        if let Some(ref name) = trigger.event_name {
            if name != &event.event_name {
                return false;
            }
        }

        for filter in &trigger.property_filters {
            if !Self::matches_filter(filter, &event.properties) {
                return false;
            }
        }

        true
    }

    fn matches_filter(filter: &PropertyFilter, properties: &Value) -> bool {
        let actual = properties.get(&filter.key);

        match filter.operator {
            FilterOperator::Equals => match (actual, &filter.value) {
                (Some(a), b) => a == b,
                (None, _) => false,
            },
            FilterOperator::Contains => match (actual, &filter.value) {
                (Some(Value::String(s)), Value::String(target)) => s.contains(target),
                (Some(Value::Array(arr)), target) => arr.contains(target),
                _ => false,
            },
            FilterOperator::StartsWith => match (actual, &filter.value) {
                (Some(Value::String(s)), Value::String(prefix)) => s.starts_with(prefix),
                _ => false,
            },
            FilterOperator::EndsWith => match (actual, &filter.value) {
                (Some(Value::String(s)), Value::String(suffix)) => s.ends_with(suffix),
                _ => false,
            },
            FilterOperator::LessThan => match (actual, &filter.value) {
                (Some(Value::Number(a)), Value::Number(b)) => {
                    a.as_f64().and_then(|fa| b.as_f64().map(|fb| fa < fb)).unwrap_or(false)
                }
                _ => false,
            },
            FilterOperator::GreaterThan => match (actual, &filter.value) {
                (Some(Value::Number(a)), Value::Number(b)) => {
                    a.as_f64().and_then(|fa| b.as_f64().map(|fb| fa > fb)).unwrap_or(false)
                }
                _ => false,
            },
            FilterOperator::InList => match (actual, &filter.value) {
                (Some(v), Value::Array(arr)) => arr.contains(v),
                _ => false,
            },
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use markov_core::models::EventRecord;
    use serde_json::json;

    fn make_event(name: &str, properties: Value) -> EventRecord {
        EventRecord {
            id: uuid::Uuid::new_v4(),
            site_id: "test-site".to_string(),
            event_name: name.to_string(),
            anonymous_id: "anon-1".to_string(),
            session_id: None,
            timestamp: chrono::Utc::now(),
            path: None,
            referrer: None,
            user_agent: None,
            properties,
        }
    }

    #[test]
    fn test_filter_operators() {
        let event = make_event(
            "page_view",
            json!({
                "url": "/products/electronics/phones",
                "price": 199.99,
                "category": "mobile",
                "tags": ["featured", "sale"]
            }),
        );

        let starts_with = PropertyFilter {
            key: "url".into(),
            operator: FilterOperator::StartsWith,
            value: json!("/products/"),
        };
        assert!(TagEvaluator::matches_filter(&starts_with, &event.properties));

        let ends_with = PropertyFilter {
            key: "url".into(),
            operator: FilterOperator::EndsWith,
            value: json!("/phones"),
        };
        assert!(TagEvaluator::matches_filter(&ends_with, &event.properties));

        let less_than = PropertyFilter {
            key: "price".into(),
            operator: FilterOperator::LessThan,
            value: json!(250.0),
        };
        assert!(TagEvaluator::matches_filter(&less_than, &event.properties));

        let in_list = PropertyFilter {
            key: "category".into(),
            operator: FilterOperator::InList,
            value: json!(["mobile", "desktop", "tablet"]),
        };
        assert!(TagEvaluator::matches_filter(&in_list, &event.properties));
    }
}
