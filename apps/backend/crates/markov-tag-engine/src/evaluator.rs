use markov_core::models::{
    EventRecord, FilterOperator, PropertyFilter, TagDefinition, TriggerRule,
};
use serde_json::Value;

pub struct TagEvaluator;

impl TagEvaluator {
    /// Evaluates a list of tags against an event, returning tags whose triggers match.
    pub fn evaluate_tags<'a>(
        tags: &'a [TagDefinition],
        event: &EventRecord,
    ) -> Vec<&'a TagDefinition> {
        tags.iter()
            .filter(|t| t.enabled && Self::matches_trigger(&t.trigger, event))
            .collect()
    }

    pub fn matches_trigger(trigger: &TriggerRule, event: &EventRecord) -> bool {
        // 1. Event name check
        if let Some(ref name) = trigger.event_name {
            if name != &event.event_name {
                return false;
            }
        }

        // 2. Property filters check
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
            FilterOperator::GreaterThan => match (actual, &filter.value) {
                (Some(Value::Number(a)), Value::Number(b)) => {
                    if let (Some(fa), Some(fb)) = (a.as_f64(), b.as_f64()) {
                        fa > fb
                    } else {
                        false
                    }
                }
                _ => false,
            },
        }
    }
}
