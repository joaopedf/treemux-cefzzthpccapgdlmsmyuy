"use client";

import { cn } from "@/lib/utils";
import { Severity } from "@/lib/types";

const severityConfig: Record<
  Severity,
  { label: string; color: string; bg: string; glow: string; dot: string }
> = {
  critical: {
    label: "CRITICAL",
    color: "text-neon-red",
    bg: "bg-neon-red/10",
    glow: "glow-red",
    dot: "bg-neon-red",
  },
  high: {
    label: "HIGH",
    color: "text-neon-amber",
    bg: "bg-neon-amber/10",
    glow: "glow-amber",
    dot: "bg-neon-amber",
  },
  medium: {
    label: "MEDIUM",
    color: "text-neon-blue",
    bg: "bg-neon-blue/10",
    glow: "glow-blue",
    dot: "bg-neon-blue",
  },
  low: {
    label: "LOW",
    color: "text-neon-green",
    bg: "bg-neon-green/10",
    glow: "glow-green",
    dot: "bg-neon-green",
  },
};

export function SeverityBadge({ severity }: { severity: Severity }) {
  const config = severityConfig[severity];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest uppercase",
        config.color,
        config.bg
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          config.dot,
          severity === "critical" && "animate-pulse-dot"
        )}
      />
      {config.label}
    </span>
  );
}

export function StatusIndicator({
  status,
}: {
  status: "investigating" | "identified" | "monitoring" | "resolved";
}) {
  const config: Record<string, { label: string; color: string; bg: string }> = {
    investigating: {
      label: "INVESTIGATING",
      color: "text-neon-red",
      bg: "bg-neon-red/10",
    },
    identified: {
      label: "IDENTIFIED",
      color: "text-neon-amber",
      bg: "bg-neon-amber/10",
    },
    monitoring: {
      label: "MONITORING",
      color: "text-neon-blue",
      bg: "bg-neon-blue/10",
    },
    resolved: {
      label: "RESOLVED",
      color: "text-neon-green",
      bg: "bg-neon-green/10",
    },
  };
  const c = config[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest uppercase",
        c.color,
        c.bg
      )}
    >
      {c.label}
    </span>
  );
}
