"use client";

import { Incident } from "@/lib/types";
import { MetricsPanel } from "./metrics-panel";
import { Timeline } from "./timeline";
import { InvestigationChat } from "./investigation-chat";
import { InvestigationSteps } from "./investigation-steps";
import { SeverityBadge, StatusIndicator } from "./severity-badge";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  Server,
  Tag,
  ChevronRight,
} from "lucide-react";

export function IncidentDetail({ incident }: { incident: Incident }) {
  return (
    <motion.div
      key={incident.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="flex h-full flex-col"
    >
      {/* Header */}
      <div className="border-b border-surface-4 p-4">
        <div className="mb-2 flex items-center gap-2">
          <SeverityBadge severity={incident.severity} />
          <StatusIndicator status={incident.status} />
          <ChevronRight className="h-3 w-3 text-muted-foreground/30" />
          <span className="font-mono text-[10px] text-muted-foreground">
            {incident.id}
          </span>
        </div>
        <h1 className="mb-2 font-mono text-sm font-bold text-foreground">
          {incident.title}
        </h1>
        <p className="mb-3 font-mono text-[11px] leading-relaxed text-muted-foreground">
          {incident.description}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
            <Server className="h-3 w-3" />
            {incident.service}
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
            <Clock className="h-3 w-3" />
            {format(new Date(incident.createdAt), "MMM d, HH:mm:ss")} UTC
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
            <Tag className="h-3 w-3" />
            {incident.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="border-surface-4 bg-surface-2 font-mono text-[9px] text-muted-foreground"
              >
                {tag}
              </Badge>
            ))}
          </span>
        </div>
      </div>

      {/* Metrics */}
      <div className="border-b border-surface-4 p-4">
        <MetricsPanel incident={incident} />
      </div>

      {/* Main content: Timeline + Chat */}
      <div className="grid min-h-0 flex-1 grid-cols-2 divide-x divide-surface-4">
        {/* Timeline */}
        <div className="flex flex-col overflow-hidden">
          <div className="flex items-center gap-2 border-b border-surface-4 px-4 py-2">
            <span className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase">
              Investigation Timeline
            </span>
            <span className="ml-auto font-mono text-[10px] text-muted-foreground">
              {incident.timeline.length} events
            </span>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-2">
            <InvestigationSteps incident={incident} />
            <div className="my-3 border-t border-surface-4" />
            <Timeline events={incident.timeline} />
          </div>
        </div>

        {/* Chat */}
        <div className="flex flex-col overflow-hidden">
          <InvestigationChat incident={incident} />
        </div>
      </div>
    </motion.div>
  );
}
