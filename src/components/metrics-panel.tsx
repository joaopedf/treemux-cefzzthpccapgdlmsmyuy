"use client";

import { cn } from "@/lib/utils";
import { Incident } from "@/lib/types";
import { motion } from "framer-motion";
import { Sparkline } from "./sparkline";
import {
  AlertTriangle,
  Timer,
  Cpu,
  MemoryStick,
  Activity,
} from "lucide-react";

function MetricCard({
  label,
  value,
  unit,
  icon: Icon,
  status,
  delay,
}: {
  label: string;
  value: number;
  unit: string;
  icon: React.ElementType;
  status: "ok" | "warn" | "critical";
  delay: number;
}) {
  const statusColors = {
    ok: "text-neon-green border-neon-green/20",
    warn: "text-neon-amber border-neon-amber/20",
    critical: "text-neon-red border-neon-red/20",
  };

  const sparklineColor = {
    ok: "text-neon-green",
    warn: "text-neon-amber",
    critical: "text-neon-red",
  };

  const glowClass = {
    ok: "",
    warn: "glow-amber",
    critical: "glow-red",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      className={cn(
        "rounded-md border bg-surface-1 p-3",
        statusColors[status],
        glowClass[status]
      )}
    >
      <div className="mb-1 flex items-center gap-1.5">
        <Icon className="h-3 w-3 text-muted-foreground" />
        <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
          {label}
        </span>
      </div>
      <div className="flex items-end justify-between gap-2">
        <div className="flex items-baseline gap-1">
          <span
            className={cn(
              "font-mono text-xl font-bold tabular-nums",
              statusColors[status].split(" ")[0]
            )}
          >
            {typeof value === "number" && value % 1 !== 0
              ? value.toFixed(1)
              : value.toLocaleString()}
          </span>
          <span className="font-mono text-[10px] text-muted-foreground">
            {unit}
          </span>
        </div>
        <Sparkline
          baseValue={value}
          variance={value * 0.1}
          color={sparklineColor[status]}
          width={60}
          height={20}
        />
      </div>
    </motion.div>
  );
}

export function MetricsPanel({ incident }: { incident: Incident }) {
  const m = incident.metrics;
  if (!m) return null;

  const getStatus = (
    value: number,
    warnThreshold: number,
    critThreshold: number
  ): "ok" | "warn" | "critical" => {
    if (value >= critThreshold) return "critical";
    if (value >= warnThreshold) return "warn";
    return "ok";
  };

  return (
    <div className="grid grid-cols-5 gap-2">
      {m.errorRate !== undefined && (
        <MetricCard
          label="Error Rate"
          value={m.errorRate}
          unit="%"
          icon={AlertTriangle}
          status={getStatus(m.errorRate, 5, 15)}
          delay={0}
        />
      )}
      {m.latencyP99 !== undefined && (
        <MetricCard
          label="P99 Latency"
          value={m.latencyP99}
          unit="ms"
          icon={Timer}
          status={getStatus(m.latencyP99, 1000, 5000)}
          delay={0.05}
        />
      )}
      {m.cpuUsage !== undefined && (
        <MetricCard
          label="CPU Usage"
          value={m.cpuUsage}
          unit="%"
          icon={Cpu}
          status={getStatus(m.cpuUsage, 70, 90)}
          delay={0.1}
        />
      )}
      {m.memoryUsage !== undefined && (
        <MetricCard
          label="Memory"
          value={m.memoryUsage}
          unit="%"
          icon={MemoryStick}
          status={getStatus(m.memoryUsage, 75, 90)}
          delay={0.15}
        />
      )}
      {m.requestsPerSec !== undefined && (
        <MetricCard
          label="Requests/s"
          value={m.requestsPerSec}
          unit="req/s"
          icon={Activity}
          status="ok"
          delay={0.2}
        />
      )}
    </div>
  );
}
