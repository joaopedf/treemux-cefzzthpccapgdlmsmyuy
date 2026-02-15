"use client";

import { cn } from "@/lib/utils";
import { useAppStore } from "@/lib/store";
import { SeverityBadge, StatusIndicator } from "./severity-badge";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";
import {
  Zap,
  Clock,
  Server,
} from "lucide-react";

export function IncidentList() {
  const { incidents, selectedIncidentId, selectIncident } = useAppStore();

  return (
    <div className="flex flex-col gap-1 p-2">
      <div className="mb-2 flex items-center gap-2 px-2">
        <Zap className="h-3.5 w-3.5 text-neon-green" />
        <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
          Active Incidents
        </span>
        <span className="ml-auto font-mono text-[10px] text-neon-green">
          {incidents.filter((i) => i.status !== "resolved").length} OPEN
        </span>
      </div>
      {incidents.map((incident, index) => (
        <motion.button
          key={incident.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05, duration: 0.3 }}
          onClick={() => selectIncident(incident.id)}
          className={cn(
            "group relative w-full rounded-md border border-transparent p-3 text-left transition-all duration-200",
            selectedIncidentId === incident.id
              ? "border-neon-green/20 bg-surface-2 glow-green"
              : "hover:border-surface-4 hover:bg-surface-1"
          )}
        >
          {/* Selection indicator */}
          {selectedIncidentId === incident.id && (
            <motion.div
              layoutId="incident-indicator"
              className="absolute top-0 left-0 h-full w-0.5 rounded-full bg-neon-green"
            />
          )}

          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex items-center gap-2">
                <SeverityBadge severity={incident.severity} />
                <StatusIndicator status={incident.status} />
              </div>
              <p className="truncate font-mono text-xs font-medium text-foreground">
                {incident.title}
              </p>
              <div className="mt-1.5 flex items-center gap-3">
                <span className="flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
                  <Server className="h-2.5 w-2.5" />
                  {incident.service}
                </span>
                <span className="flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
                  <Clock className="h-2.5 w-2.5" />
                  {formatDistanceToNow(new Date(incident.createdAt), {
                    addSuffix: true,
                  })}
                </span>
              </div>
            </div>
            <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
              {incident.id}
            </span>
          </div>
        </motion.button>
      ))}
    </div>
  );
}
