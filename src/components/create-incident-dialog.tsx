"use client";

import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { Incident, Severity } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Zap, AlertTriangle, AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const SCENARIO_TEMPLATES = [
  {
    title: "Database Connection Pool Exhaustion",
    description:
      "PostgreSQL connection pool saturated. Active connections at max limit (100/100). Queries timing out after 30s. Application returning 503 errors.",
    service: "user-service",
    severity: "critical" as Severity,
    tags: ["database", "postgresql", "connection-pool"],
  },
  {
    title: "Memory Leak in Worker Process",
    description:
      "Background job worker RSS memory growing linearly (~50MB/hour). No GC reclamation observed. OOM killer triggered twice in the last hour.",
    service: "job-worker",
    severity: "high" as Severity,
    tags: ["memory-leak", "oom", "worker"],
  },
  {
    title: "SSL Certificate Expiration Warning",
    description:
      "TLS certificate for api.example.com expires in 48 hours. Auto-renewal via Let's Encrypt failed due to DNS challenge timeout.",
    service: "ingress-controller",
    severity: "medium" as Severity,
    tags: ["ssl", "certificate", "dns", "lets-encrypt"],
  },
  {
    title: "Redis Cluster Split-Brain",
    description:
      "Redis Sentinel detected network partition. Two masters elected simultaneously. Data inconsistency detected across shards. Write conflicts accumulating.",
    service: "cache-layer",
    severity: "critical" as Severity,
    tags: ["redis", "split-brain", "cluster", "data-consistency"],
  },
];

export function CreateIncidentDialog() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [service, setService] = useState("");
  const [severity, setSeverity] = useState<Severity>("high");
  const [tags, setTags] = useState("");

  const { addIncident, selectIncident } = useAppStore();

  const handleCreate = () => {
    const now = new Date().toISOString();
    const id = `INC-2026-${String(Math.floor(Math.random() * 9000) + 1000)}`;
    const incident: Incident = {
      id,
      title,
      description,
      severity,
      status: "investigating",
      service,
      createdAt: now,
      updatedAt: now,
      metrics: {
        errorRate: Math.random() * 30,
        latencyP99: Math.floor(Math.random() * 15000),
        cpuUsage: Math.floor(Math.random() * 100),
        memoryUsage: Math.floor(Math.random() * 100),
        requestsPerSec: Math.floor(Math.random() * 5000),
      },
      timeline: [
        {
          id: "t1",
          timestamp: now,
          type: "alert",
          title: `Alert Triggered: ${service} anomaly detected`,
          description: `Automated monitoring detected an anomaly. ${description.substring(0, 100)}...`,
        },
        {
          id: "t2",
          timestamp: new Date(Date.now() + 15000).toISOString(),
          type: "agent_action",
          title: "Reflex Agent: Initiating automated investigation",
          description:
            "Analyzing logs, metrics, and service dependencies to diagnose the issue.",
        },
      ],
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    addIncident(incident);
    selectIncident(id);
    setOpen(false);
    resetForm();
  };

  const applyTemplate = (template: (typeof SCENARIO_TEMPLATES)[0]) => {
    setTitle(template.title);
    setDescription(template.description);
    setService(template.service);
    setSeverity(template.severity);
    setTags(template.tags.join(", "));
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setService("");
    setSeverity("high");
    setTags("");
  };

  const severityOptions: { value: Severity; label: string; icon: React.ElementType; color: string }[] = [
    { value: "critical", label: "Critical", icon: AlertCircle, color: "text-neon-red border-neon-red/30 bg-neon-red/5" },
    { value: "high", label: "High", icon: AlertTriangle, color: "text-neon-amber border-neon-amber/30 bg-neon-amber/5" },
    { value: "medium", label: "Medium", icon: Info, color: "text-neon-blue border-neon-blue/30 bg-neon-blue/5" },
    { value: "low", label: "Low", icon: Zap, color: "text-neon-green border-neon-green/30 bg-neon-green/5" },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 border-neon-green/20 bg-neon-green/5 font-mono text-[10px] text-neon-green hover:bg-neon-green/10 hover:text-neon-green"
        >
          <Plus className="h-3 w-3" />
          SIMULATE INCIDENT
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-xl border-surface-4 bg-surface-0 font-mono">
        <DialogHeader>
          <DialogTitle className="font-mono text-sm tracking-wider text-foreground">
            Create Incident Simulation
          </DialogTitle>
        </DialogHeader>

        {/* Templates */}
        <div className="mb-3">
          <p className="mb-2 text-[10px] tracking-wider text-muted-foreground uppercase">
            Quick Templates
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {SCENARIO_TEMPLATES.map((template) => (
              <button
                key={template.title}
                onClick={() => applyTemplate(template)}
                className="rounded-md border border-surface-4 bg-surface-1 p-2 text-left transition-colors hover:border-neon-green/20"
              >
                <span className="block truncate text-[10px] font-medium text-foreground">
                  {template.title}
                </span>
                <span className="block text-[9px] text-muted-foreground">
                  {template.service}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-[10px] tracking-wider text-muted-foreground uppercase">
              Title
            </label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Payment Gateway Timeout"
              className="border-surface-4 bg-surface-1 font-mono text-xs"
            />
          </div>
          <div>
            <label className="mb-1 block text-[10px] tracking-wider text-muted-foreground uppercase">
              Description
            </label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the incident symptoms..."
              className="border-surface-4 bg-surface-1 font-mono text-xs"
              rows={3}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-[10px] tracking-wider text-muted-foreground uppercase">
                Service
              </label>
              <Input
                value={service}
                onChange={(e) => setService(e.target.value)}
                placeholder="e.g., payment-service"
                className="border-surface-4 bg-surface-1 font-mono text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-[10px] tracking-wider text-muted-foreground uppercase">
                Tags (comma-separated)
              </label>
              <Input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="e.g., database, timeout"
                className="border-surface-4 bg-surface-1 font-mono text-xs"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-[10px] tracking-wider text-muted-foreground uppercase">
              Severity
            </label>
            <div className="flex gap-1.5">
              {severityOptions.map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.value}
                    onClick={() => setSeverity(opt.value)}
                    className={cn(
                      "flex flex-1 items-center justify-center gap-1.5 rounded-md border px-2 py-1.5 text-[10px] font-medium transition-colors",
                      severity === opt.value
                        ? opt.color
                        : "border-surface-4 text-muted-foreground hover:border-surface-4 hover:bg-surface-1"
                    )}
                  >
                    <Icon className="h-3 w-3" />
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-2 flex justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setOpen(false)}
            className="border-surface-4 font-mono text-[10px]"
          >
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={handleCreate}
            disabled={!title || !description || !service}
            className="bg-neon-green font-mono text-[10px] font-bold text-surface-0 hover:bg-neon-green/90 disabled:opacity-30"
          >
            <Zap className="mr-1 h-3 w-3" />
            LAUNCH INCIDENT
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
