"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Bot, Activity, ArrowRight, Clock, Brain, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Bot,
    title: "AI-Powered Investigation",
    description:
      "Autonomous agents analyze logs, metrics, and traces to diagnose production issues before your team even opens a terminal.",
    color: "text-neon-green",
    bg: "bg-neon-green/10",
  },
  {
    icon: Brain,
    title: "Multi-Turn Reasoning",
    description:
      "Engage in deep, multi-turn conversations with the AI agent. Drill into root causes, explore hypotheses, and get actionable remediation.",
    color: "text-neon-blue",
    bg: "bg-neon-blue/10",
  },
  {
    icon: Activity,
    title: "Real-Time Telemetry",
    description:
      "Live metrics, error rates, latency, and resource utilization — all correlated with the investigation timeline automatically.",
    color: "text-neon-amber",
    bg: "bg-neon-amber/10",
  },
  {
    icon: Terminal,
    title: "Runbook Generation",
    description:
      "AI generates executable runbooks with specific commands, code patches, and rollback strategies tailored to each incident.",
    color: "text-neon-purple",
    bg: "bg-neon-purple/10",
  },
];

const stats = [
  { value: "73%", label: "Faster MTTR", icon: Clock },
  { value: "24/7", label: "AI On-Call", icon: Bot },
  { value: "< 15s", label: "First Diagnosis", icon: Zap },
  { value: "0", label: "Burnout", icon: Activity },
];

export function LandingHero({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="noise relative min-h-screen overflow-hidden bg-surface-0">
      {/* Grid background */}
      <div className="grid-bg pointer-events-none absolute inset-0" />

      {/* Gradient orbs */}
      <div className="pointer-events-none absolute top-[-200px] left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-neon-green/5 blur-[150px]" />
      <div className="pointer-events-none absolute top-[300px] right-[-100px] h-[400px] w-[400px] rounded-full bg-neon-blue/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20">
        {/* Header */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-20 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neon-green/10 glow-green">
              <Shield className="h-4.5 w-4.5 text-neon-green" />
            </div>
            <span className="text-gradient font-mono text-sm font-bold tracking-[0.15em] uppercase">
              Reflex
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
              <div className="h-1.5 w-1.5 rounded-full bg-neon-green animate-pulse-dot" />
              SYSTEMS NOMINAL
            </span>
          </div>
        </motion.nav>

        {/* Hero */}
        <div className="mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-neon-green/20 bg-neon-green/5 px-4 py-1.5"
          >
            <Zap className="h-3 w-3 text-neon-green" />
            <span className="font-mono text-[11px] text-neon-green">
              PagerDuty, Reimagined for 2026
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mx-auto mb-6 max-w-3xl font-mono text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl"
          >
            Stop Paging Humans.
            <br />
            <span className="text-gradient">Start Deploying Agents.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mx-auto mb-10 max-w-2xl font-mono text-sm leading-relaxed text-muted-foreground"
          >
            Reflex is an AI-native incident command center. When your systems break
            at 3am, AI agents autonomously investigate, diagnose root causes, and
            generate remediation plans — so your engineers can actually sleep.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Button
              onClick={onEnter}
              size="lg"
              className="group gap-2 bg-neon-green px-8 font-mono text-xs font-bold tracking-wider text-surface-0 hover:bg-neon-green/90 glow-green"
            >
              ENTER COMMAND CENTER
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mx-auto mb-24 grid max-w-3xl grid-cols-4 gap-4"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
                className="rounded-lg border border-surface-4 bg-surface-1/50 p-4 text-center backdrop-blur-sm"
              >
                <Icon className="mx-auto mb-2 h-4 w-4 text-neon-green/60" />
                <div className="font-mono text-2xl font-bold text-neon-green">
                  {stat.value}
                </div>
                <div className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Features */}
        <div className="mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mb-3 text-center font-mono text-[10px] tracking-[0.3em] text-neon-green uppercase"
          >
            Core Capabilities
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.5 }}
            className="mx-auto mb-12 max-w-xl text-center font-mono text-xs text-muted-foreground"
          >
            What if PagerDuty had been founded in 2026, with AI at its core?
          </motion.p>
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.1, duration: 0.4 }}
                  className="group rounded-lg border border-surface-4 bg-surface-1/30 p-6 backdrop-blur-sm transition-all duration-300 hover:border-surface-4 hover:bg-surface-1/60"
                >
                  <div
                    className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${feature.bg}`}
                  >
                    <Icon className={`h-5 w-5 ${feature.color}`} />
                  </div>
                  <h3 className="mb-2 font-mono text-sm font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="font-mono text-[11px] leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* YC callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mb-12 rounded-lg border border-neon-green/20 bg-neon-green/5 p-6 text-center"
        >
          <p className="mb-1 font-mono text-[10px] tracking-[0.2em] text-neon-green/60 uppercase">
            TreeHacks 2026 / YC Challenge
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            PagerDuty was Y Combinator W10. Reflex asks:{" "}
            <span className="text-foreground">
              &ldquo;What if PagerDuty were founded today, with AI in the driver&apos;s seat?&rdquo;
            </span>
          </p>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          className="text-center font-mono text-[10px] text-muted-foreground/40"
        >
          Built with Claude &middot; Vercel AI SDK &middot; Next.js &middot; TreeHacks 2026
        </motion.div>
      </div>
    </div>
  );
}
