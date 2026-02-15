import { Incident } from "./types";

export const MOCK_INCIDENTS: Incident[] = [
  {
    id: "INC-2026-0217",
    title: "Payment Gateway Timeout — Stripe Webhook Failures",
    description:
      "Elevated 5xx error rates on payment processing service. Stripe webhooks timing out after 30s, causing payment confirmations to fail silently. Customer complaints increasing.",
    severity: "critical",
    status: "investigating",
    service: "payment-service",
    createdAt: "2026-02-15T08:23:00Z",
    updatedAt: "2026-02-15T08:25:00Z",
    metrics: {
      errorRate: 23.4,
      latencyP99: 12400,
      cpuUsage: 87,
      memoryUsage: 92,
      requestsPerSec: 340,
    },
    timeline: [
      {
        id: "t1",
        timestamp: "2026-02-15T08:23:00Z",
        type: "alert",
        title: "Alert Triggered: payment-service error rate > 10%",
        description:
          "Datadog alert fired. Error rate spiked from 0.3% to 23.4% in the last 5 minutes.",
        metadata: { source: "Datadog", alert_id: "ALR-88291" },
      },
      {
        id: "t2",
        timestamp: "2026-02-15T08:23:15Z",
        type: "agent_action",
        title: "Reflex Agent: Initiating automated investigation",
        description:
          "Pulling recent deployment logs, checking service dependencies, and analyzing error patterns.",
      },
      {
        id: "t3",
        timestamp: "2026-02-15T08:23:45Z",
        type: "diagnosis",
        title: "Connection Pool Exhaustion Detected",
        description:
          "Database connection pool saturated (50/50 connections in use). Recent deployment v2.14.3 introduced a connection leak in the payment reconciliation worker.",
        metadata: { commit: "a3f8b2c", deployed_by: "ci-pipeline" },
      },
    ],
    tags: ["payments", "database", "connection-pool", "deployment"],
  },
  {
    id: "INC-2026-0216",
    title: "Auth Service — JWT Validation Failures Across Regions",
    description:
      "Users in EU and APAC regions unable to authenticate. JWT signature validation failing due to key rotation mismatch between regions.",
    severity: "high",
    status: "identified",
    service: "auth-service",
    createdAt: "2026-02-15T06:11:00Z",
    updatedAt: "2026-02-15T07:45:00Z",
    metrics: {
      errorRate: 8.7,
      latencyP99: 890,
      cpuUsage: 34,
      memoryUsage: 61,
      requestsPerSec: 1200,
    },
    timeline: [
      {
        id: "t1",
        timestamp: "2026-02-15T06:11:00Z",
        type: "alert",
        title: "Alert: auth-service 401 rate spike in eu-west-1",
        description: "401 response rate increased from 2% to 34% in eu-west-1.",
      },
      {
        id: "t2",
        timestamp: "2026-02-15T06:12:00Z",
        type: "agent_action",
        title: "Reflex Agent: Cross-region comparison initiated",
        description:
          "Comparing JWT signing key versions across us-east-1, eu-west-1, and ap-southeast-1.",
      },
      {
        id: "t3",
        timestamp: "2026-02-15T06:13:30Z",
        type: "diagnosis",
        title: "Key rotation propagation delay identified",
        description:
          "us-east-1 rotated to key version 47 at 05:58 UTC. eu-west-1 and ap-southeast-1 still on key version 46. Consul KV sync lag detected.",
        metadata: { expected_key: "v47", actual_key_eu: "v46" },
      },
      {
        id: "t4",
        timestamp: "2026-02-15T06:15:00Z",
        type: "remediation",
        title: "Suggested Fix: Force key sync + dual-key validation",
        description:
          "1) Force Consul KV sync to affected regions. 2) Enable dual-key validation as interim fix. 3) Review key rotation propagation timeout settings.",
      },
    ],
    tags: ["authentication", "jwt", "multi-region", "consul"],
  },
  {
    id: "INC-2026-0215",
    title: "CDN Cache Invalidation Storm",
    description:
      "Automated cache invalidation triggered a thundering herd to origin servers. Origin traffic 40x normal levels.",
    severity: "medium",
    status: "monitoring",
    service: "cdn-edge",
    createdAt: "2026-02-15T03:00:00Z",
    updatedAt: "2026-02-15T05:30:00Z",
    metrics: {
      errorRate: 2.1,
      latencyP99: 3400,
      cpuUsage: 78,
      memoryUsage: 55,
      requestsPerSec: 45000,
    },
    timeline: [
      {
        id: "t1",
        timestamp: "2026-02-15T03:00:00Z",
        type: "alert",
        title: "Origin server traffic anomaly",
        description: "Origin receiving 45k req/s (normal: ~1.1k req/s).",
      },
      {
        id: "t2",
        timestamp: "2026-02-15T03:02:00Z",
        type: "agent_action",
        title: "Reflex Agent: Traffic pattern analysis",
        description: "Analyzing cache headers, invalidation events, and origin load balancer metrics.",
      },
      {
        id: "t3",
        timestamp: "2026-02-15T03:04:00Z",
        type: "diagnosis",
        title: "Bulk cache invalidation triggered thundering herd",
        description:
          "Marketing team's bulk content update invalidated 2.3M cache entries simultaneously. All edge nodes requested fresh content from origin.",
      },
      {
        id: "t4",
        timestamp: "2026-02-15T03:06:00Z",
        type: "remediation",
        title: "Applied staggered re-warming strategy",
        description: "Implemented request coalescing at origin + staggered cache warming across edge POPs.",
      },
      {
        id: "t5",
        timestamp: "2026-02-15T05:30:00Z",
        type: "status_change",
        title: "Status: Monitoring",
        description: "Cache hit ratio recovering (currently 94.2%, target 99.1%). Continuing to monitor.",
      },
    ],
    tags: ["cdn", "cache", "thundering-herd", "origin"],
  },
  {
    id: "INC-2026-0214",
    title: "Kafka Consumer Lag — Order Processing Delayed",
    description:
      "Consumer group 'order-processor' experiencing growing lag on partitions 3, 7, 12. Orders delayed by up to 15 minutes.",
    severity: "high",
    status: "investigating",
    service: "order-service",
    createdAt: "2026-02-15T09:10:00Z",
    updatedAt: "2026-02-15T09:12:00Z",
    metrics: {
      errorRate: 0.4,
      latencyP99: 890000,
      cpuUsage: 45,
      memoryUsage: 73,
      requestsPerSec: 890,
    },
    timeline: [
      {
        id: "t1",
        timestamp: "2026-02-15T09:10:00Z",
        type: "alert",
        title: "Consumer lag threshold exceeded",
        description:
          "order-processor consumer group lag: 847,000 messages (threshold: 100,000).",
        metadata: { partitions: "3, 7, 12", consumer_group: "order-processor" },
      },
      {
        id: "t2",
        timestamp: "2026-02-15T09:10:30Z",
        type: "agent_action",
        title: "Reflex Agent: Analyzing partition distribution and consumer health",
        description:
          "Checking consumer instance health, partition assignments, and message processing rates.",
      },
    ],
    tags: ["kafka", "consumer-lag", "orders", "messaging"],
  },
];

export function getIncidentById(id: string): Incident | undefined {
  return MOCK_INCIDENTS.find((inc) => inc.id === id);
}
