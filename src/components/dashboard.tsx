"use client";

import { useAppStore } from "@/lib/store";
import { IncidentList } from "./incident-list";
import { IncidentDetail } from "./incident-detail";
import { CreateIncidentDialog } from "./create-incident-dialog";
import { LiveClock } from "./live-clock";
import { motion } from "framer-motion";
import {
  Shield,
  Radio,
  Activity,
  ChevronRight,
} from "lucide-react";

function EmptyState() {
  return (
    <div className="flex h-full flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-surface-4 bg-surface-1">
          <Shield className="h-8 w-8 text-neon-green/40" />
        </div>
        <h2 className="mb-2 font-mono text-sm font-bold text-foreground">
          Select an Incident
        </h2>
        <p className="max-w-xs font-mono text-[11px] leading-relaxed text-muted-foreground">
          Choose an incident from the sidebar to begin AI-powered investigation,
          or simulate a new incident to see Reflex in action.
        </p>
        <div className="mt-6 flex items-center justify-center gap-2">
          <ChevronRight className="h-3 w-3 text-neon-green/40" />
          <span className="font-mono text-[10px] text-neon-green/60">
            AI Agent standing by
          </span>
        </div>
      </motion.div>
    </div>
  );
}

function StatusBar() {
  const { incidents } = useAppStore();
  const critical = incidents.filter((i) => i.severity === "critical" && i.status !== "resolved").length;
  const investigating = incidents.filter((i) => i.status === "investigating").length;

  return (
    <div className="flex h-6 items-center gap-4 border-t border-surface-4 bg-surface-0 px-4">
      <span className="flex items-center gap-1.5 font-mono text-[9px] text-muted-foreground">
        <div className="h-1.5 w-1.5 rounded-full bg-neon-green animate-pulse-dot" />
        SYSTEM OPERATIONAL
      </span>
      {critical > 0 && (
        <span className="flex items-center gap-1 font-mono text-[9px] text-neon-red">
          <Activity className="h-2.5 w-2.5" />
          {critical} CRITICAL
        </span>
      )}
      {investigating > 0 && (
        <span className="flex items-center gap-1 font-mono text-[9px] text-neon-amber">
          <Radio className="h-2.5 w-2.5" />
          {investigating} INVESTIGATING
        </span>
      )}
      <span className="ml-auto flex items-center gap-3">
        <LiveClock />
        <span className="font-mono text-[9px] text-muted-foreground/40">
          REFLEX v0.1.0
        </span>
      </span>
    </div>
  );
}

export function Dashboard() {
  const { incidents, selectedIncidentId } = useAppStore();
  const selectedIncident = incidents.find(
    (inc) => inc.id === selectedIncidentId
  );

  return (
    <div className="noise flex h-screen flex-col overflow-hidden bg-surface-0">
      {/* Top bar */}
      <header className="flex h-11 shrink-0 items-center justify-between border-b border-surface-4 bg-surface-0 px-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-neon-green/10 glow-green">
              <Shield className="h-3.5 w-3.5 text-neon-green" />
            </div>
            <span className="text-gradient font-mono text-xs font-bold tracking-[0.15em] uppercase">
              Reflex
            </span>
          </div>
          <div className="h-3 w-px bg-surface-4" />
          <span className="font-mono text-[10px] tracking-wider text-muted-foreground">
            INCIDENT COMMAND CENTER
          </span>
        </div>
        <div className="flex items-center gap-3">
          <CreateIncidentDialog />
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-neon-green animate-pulse-dot" />
            <span className="font-mono text-[10px] text-neon-green">
              AGENT ONLINE
            </span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="grid min-h-0 flex-1 grid-cols-[320px_1fr]">
        {/* Sidebar */}
        <aside className="overflow-y-auto border-r border-surface-4 bg-surface-0">
          <IncidentList />
        </aside>

        {/* Detail / Empty State */}
        <main className="grid-bg relative overflow-hidden">
          {selectedIncident ? (
            <IncidentDetail incident={selectedIncident} />
          ) : (
            <EmptyState />
          )}
        </main>
      </div>

      {/* Status bar */}
      <StatusBar />
    </div>
  );
}
