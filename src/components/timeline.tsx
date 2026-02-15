"use client";

import { cn } from "@/lib/utils";
import { TimelineEvent } from "@/lib/types";
import { motion } from "framer-motion";
import { format } from "date-fns";
import {
  AlertCircle,
  Bot,
  Search,
  Wrench,
  User,
  ArrowRight,
} from "lucide-react";

const typeConfig: Record<
  TimelineEvent["type"],
  { icon: React.ElementType; color: string; bgColor: string }
> = {
  alert: {
    icon: AlertCircle,
    color: "text-neon-red",
    bgColor: "bg-neon-red/10",
  },
  agent_action: {
    icon: Bot,
    color: "text-neon-green",
    bgColor: "bg-neon-green/10",
  },
  diagnosis: {
    icon: Search,
    color: "text-neon-blue",
    bgColor: "bg-neon-blue/10",
  },
  remediation: {
    icon: Wrench,
    color: "text-neon-amber",
    bgColor: "bg-neon-amber/10",
  },
  user_action: {
    icon: User,
    color: "text-neon-purple",
    bgColor: "bg-neon-purple/10",
  },
  status_change: {
    icon: ArrowRight,
    color: "text-muted-foreground",
    bgColor: "bg-surface-3",
  },
};

export function Timeline({ events }: { events: TimelineEvent[] }) {
  return (
    <div className="relative space-y-0">
      {/* Vertical line */}
      <div className="absolute top-0 left-[15px] h-full w-px bg-surface-4" />

      {events.map((event, index) => {
        const config = typeConfig[event.type];
        const Icon = config.icon;

        return (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08, duration: 0.3 }}
            className="relative flex gap-3 py-3"
          >
            {/* Icon */}
            <div
              className={cn(
                "relative z-10 flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-md",
                config.bgColor
              )}
            >
              <Icon className={cn("h-3.5 w-3.5", config.color)} />
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1">
              <div className="mb-0.5 flex items-center gap-2">
                <span className={cn("font-mono text-xs font-medium", config.color)}>
                  {event.title}
                </span>
              </div>
              <p className="font-mono text-[11px] leading-relaxed text-muted-foreground">
                {event.description}
              </p>
              {event.metadata && (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {Object.entries(event.metadata).map(([key, value]) => (
                    <span
                      key={key}
                      className="inline-flex items-center gap-1 rounded-sm bg-surface-3 px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground"
                    >
                      <span className="text-muted-foreground/60">{key}:</span>
                      <span className="text-foreground/80">{value}</span>
                    </span>
                  ))}
                </div>
              )}
              <span className="mt-1 block font-mono text-[9px] text-muted-foreground/50">
                {format(new Date(event.timestamp), "HH:mm:ss.SSS")} UTC
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
