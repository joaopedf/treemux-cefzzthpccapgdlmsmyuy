"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Incident } from "@/lib/types";
import {
  CheckCircle2,
  Circle,
  Loader2,
  Search,
  Database,
  GitBranch,
  Network,
  FileText,
  Shield,
} from "lucide-react";

interface Step {
  id: string;
  label: string;
  icon: React.ElementType;
  status: "pending" | "running" | "complete";
  detail?: string;
}

const getStepsForIncident = (incident: Incident): Step[] => [
  {
    id: "s1",
    label: "Analyzing alert triggers",
    icon: Search,
    status: "pending",
    detail: `Parsing ${incident.timeline.length} alert events from monitoring pipeline`,
  },
  {
    id: "s2",
    label: "Querying service metrics",
    icon: Database,
    status: "pending",
    detail: `Fetching metrics for ${incident.service} — error rate, latency, saturation`,
  },
  {
    id: "s3",
    label: "Checking recent deployments",
    icon: GitBranch,
    status: "pending",
    detail: "Scanning CI/CD pipeline for recent deploys and config changes",
  },
  {
    id: "s4",
    label: "Mapping service dependencies",
    icon: Network,
    status: "pending",
    detail: "Tracing upstream and downstream service impact",
  },
  {
    id: "s5",
    label: "Correlating log patterns",
    icon: FileText,
    status: "pending",
    detail: "Running pattern analysis on error logs from the last 30 minutes",
  },
  {
    id: "s6",
    label: "Generating diagnosis",
    icon: Shield,
    status: "pending",
    detail: "Synthesizing findings into root cause analysis",
  },
];

export function InvestigationSteps({ incident }: { incident: Incident }) {
  const [steps, setSteps] = useState<Step[]>(() =>
    getStepsForIncident(incident)
  );
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    setSteps(getStepsForIncident(incident));
    setCurrentStep(0);
  }, [incident.id]);

  useEffect(() => {
    if (currentStep >= steps.length) return;

    // Mark current step as running
    setSteps((prev) =>
      prev.map((s, i) => (i === currentStep ? { ...s, status: "running" } : s))
    );

    const timeout = setTimeout(
      () => {
        // Mark current step as complete and advance
        setSteps((prev) =>
          prev.map((s, i) =>
            i === currentStep ? { ...s, status: "complete" } : s
          )
        );
        setCurrentStep((prev) => prev + 1);
      },
      1200 + Math.random() * 800
    );

    return () => clearTimeout(timeout);
  }, [currentStep, steps.length]);

  return (
    <div className="space-y-1">
      <div className="mb-2 flex items-center gap-2">
        <span className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase">
          Agent Investigation
        </span>
        {currentStep < steps.length && (
          <span className="font-mono text-[10px] text-neon-green">
            {currentStep + 1}/{steps.length}
          </span>
        )}
        {currentStep >= steps.length && (
          <span className="font-mono text-[10px] text-neon-green">
            COMPLETE
          </span>
        )}
      </div>
      <AnimatePresence mode="popLayout">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05, duration: 0.2 }}
              className={cn(
                "flex items-center gap-2 rounded-md px-2 py-1.5 transition-colors",
                step.status === "running" && "bg-neon-green/5",
                step.status === "complete" && "opacity-60"
              )}
            >
              {step.status === "pending" && (
                <Circle className="h-3.5 w-3.5 text-muted-foreground/30" />
              )}
              {step.status === "running" && (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-neon-green" />
              )}
              {step.status === "complete" && (
                <CheckCircle2 className="h-3.5 w-3.5 text-neon-green" />
              )}
              <Icon
                className={cn(
                  "h-3 w-3",
                  step.status === "running"
                    ? "text-neon-green"
                    : "text-muted-foreground/50"
                )}
              />
              <div className="min-w-0 flex-1">
                <span
                  className={cn(
                    "font-mono text-[11px]",
                    step.status === "running"
                      ? "text-neon-green"
                      : step.status === "complete"
                        ? "text-muted-foreground"
                        : "text-muted-foreground/60"
                  )}
                >
                  {step.label}
                </span>
                {step.status === "running" && step.detail && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-0.5 font-mono text-[9px] text-muted-foreground/50"
                  >
                    {step.detail}
                  </motion.p>
                )}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
