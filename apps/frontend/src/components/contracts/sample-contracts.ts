import type { ContractDefinition } from "./types";

export const SAMPLE_CONTRACTS: ContractDefinition[] = [
  {
    id: "OrderCompleted",
    name: "OrderCompleted",
    version: "v3.1.0",
    title: "OrderCompleted.schema.ts",
    constName: "OrderCompletedContract",
    typeName: "OrderCompletedPayload",
    fieldsSummary: "9 fields • 2 strict enums • 0 any",
    adherenceRate: "99.99% OK",
    statusText: "99.99% OK",
    description: "Checkout transaction egress with Blake3 customer signature.",
    code: `// Generated automatically from @markov/tracker v2.4.1 schema pipeline
import { z } from 'zod';
import type { BaseTelemetryPayload } from '@markov/contracts-core';

// Runtime contract definition
export const OrderCompletedContract = z.object({
  order_id: z.string().uuid({ message: 'RFC 4122 standard UUID required' }),
  customer_id_salted: z.string().min(64).max(64), // BLAKE3 hash with rotating daily salt
  revenue: z.number().positive({ message: 'Revenue must exceed 0.00' }),
  currency: z.enum(['USD', 'EUR', 'GBP', 'JPY']),
  tax: z.number().nonnegative().default(0),
  coupon_code: z.string().regex(/^[A-Z0-9_-]{3,20}$/).optional(),
  items: z.array(z.object({
    sku: z.string().min(3),
    unit_price: z.number().positive(),
    qty: z.number().int().min(1)
  })).min(1, { message: 'Orders must carry at least 1 line item' }),
  attribution_source: z.enum(['direct', 'organic_search', 'partner_edge', 'custom_webhook'])
}).strict();

// Inferred TypeScript Type (Deterministic)
export type OrderCompletedPayload = z.infer<typeof OrderCompletedContract>;`,
  },
  {
    id: "SubscriptionUpgraded",
    name: "SubscriptionUpgraded",
    version: "v2.0.4",
    title: "SubscriptionUpgraded.schema.ts",
    constName: "SubscriptionUpgradedContract",
    typeName: "SubscriptionUpgradedPayload",
    fieldsSummary: "7 fields • MRR delta strict positive",
    adherenceRate: "100.0% OK",
    statusText: "100.0% OK",
    description: "Billing lifecycle tier adjustments with localized taxes.",
    code: `import { z } from 'zod';

export const SubscriptionUpgradedContract = z.object({
  tenant_id: z.string().cuid2(),
  plan_tier_previous: z.enum(['community', 'pro', 'growth']),
  plan_tier_next: z.enum(['pro', 'growth', 'enterprise_edge']),
  delta_mrr_cents: z.number().int().positive(),
  billing_interval: z.enum(['monthly', 'annual']),
  seats_committed: z.number().int().min(1)
}).strict();

export type SubscriptionUpgradedPayload = z.infer<typeof SubscriptionUpgradedContract>;`,
  },
  {
    id: "TelemetryHeartbeat",
    name: "TelemetryHeartbeat",
    version: "v1.8.0",
    title: "TelemetryHeartbeat.schema.ts",
    constName: "TelemetryHeartbeatContract",
    typeName: "TelemetryHeartbeatPayload",
    fieldsSummary: "12 fields • client hardware fingerprint",
    adherenceRate: "99.95% OK",
    statusText: "99.95% OK",
    description: "System resource status, canvas hash & frame render latency.",
    code: `import { z } from 'zod';

export const TelemetryHeartbeatContract = z.object({
  client_instance_id: z.string().uuid(),
  uptime_seconds: z.number().nonnegative(),
  dom_interactive_ms: z.number().positive(),
  memory_heap_used_mb: z.number().positive(),
  network_effective_type: z.enum(['4g', '3g', '2g', 'slow-2g', 'wifi']),
  battery_level_normalized: z.number().min(0).max(1).optional()
}).strict();

export type TelemetryHeartbeatPayload = z.infer<typeof TelemetryHeartbeatContract>;`,
  },
  {
    id: "AuthSessionStarted",
    name: "AuthSessionStarted",
    version: "v4.0.0",
    title: "AuthSessionStarted.schema.ts",
    constName: "AuthSessionStartedContract",
    typeName: "AuthSessionStartedPayload",
    fieldsSummary: "5 fields • Blake3 salted visitor key",
    adherenceRate: "14 quarantined",
    isWarning: true,
    statusText: "14 quarantined",
    description: "Session handshake with zero IP persistence guarantee.",
    code: `import { z } from 'zod';

export const AuthSessionStartedContract = z.object({
  session_hash: z.string().length(64),
  sso_provider: z.enum(['okta', 'google_workspace', 'azure_ad', 'passkey']),
  mfa_method: z.enum(['webauthn', 'totp', 'hardware_key']),
  auth_latency_ms: z.number().nonnegative(),
  is_first_session: z.boolean()
}).strict();

export type AuthSessionStartedPayload = z.infer<typeof AuthSessionStartedContract>;`,
  },
  {
    id: "FeatureFlagEvaluated",
    name: "FeatureFlagEvaluated",
    version: "v1.2.1",
    title: "FeatureFlagEvaluated.schema.ts",
    constName: "FeatureFlagEvaluatedContract",
    typeName: "FeatureFlagEvaluatedPayload",
    fieldsSummary: "4 fields • variant enum resolution",
    adherenceRate: "100.0% OK",
    statusText: "100.0% OK",
    description: "Edge bucketing result with seed determinism metadata.",
    code: `import { z } from 'zod';

export const FeatureFlagEvaluatedContract = z.object({
  flag_key: z.string().min(1),
  assigned_variant: z.string(),
  evaluation_reason: z.enum(['rule_match', 'target_match', 'fallback_default']),
  evaluation_duration_us: z.number().nonnegative()
}).strict();

export type FeatureFlagEvaluatedPayload = z.infer<typeof FeatureFlagEvaluatedContract>;`,
  },
];
