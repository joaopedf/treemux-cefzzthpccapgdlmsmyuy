export type Severity = "critical" | "high" | "medium" | "low";
export type IncidentStatus = "investigating" | "identified" | "monitoring" | "resolved";

export interface Incident {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  status: IncidentStatus;
  service: string;
  createdAt: string;
  updatedAt: string;
  metrics?: {
    errorRate?: number;
    latencyP99?: number;
    cpuUsage?: number;
    memoryUsage?: number;
    requestsPerSec?: number;
  };
  timeline: TimelineEvent[];
  tags: string[];
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  type: "alert" | "agent_action" | "diagnosis" | "remediation" | "user_action" | "status_change";
  title: string;
  description: string;
  metadata?: Record<string, string>;
}

export interface AgentMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  thinking?: string;
}

export interface InvestigationStep {
  id: string;
  label: string;
  status: "pending" | "running" | "complete" | "error";
  detail?: string;
  duration?: number;
}
