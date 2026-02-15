"use client";

import { useChat } from "@ai-sdk/react";
import { TextStreamChatTransport } from "ai";
import { cn } from "@/lib/utils";
import { Incident } from "@/lib/types";
import { useRef, useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, User, Send, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

function MarkdownContent({ content }: { content: string }) {
  const html = content
    .replace(/### (.*)/g, "<h3>$1</h3>")
    .replace(/## (.*)/g, "<h2>$1</h2>")
    .replace(/# (.*)/g, "<h1>$1</h1>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`\n]+)`/g, "<code>$1</code>")
    .replace(/```[\w]*\n([\s\S]*?)```/g, "<pre><code>$1</code></pre>")
    .replace(/^- (.*)/gm, "<li>$1</li>")
    .replace(/^(\d+)\. (.*)/gm, "<li>$2</li>")
    .replace(/\n\n/g, "</p><p>")
    .replace(/\n/g, "<br/>");

  return (
    <div
      className="prose-reflex font-mono text-xs leading-relaxed"
      dangerouslySetInnerHTML={{ __html: `<p>${html}</p>` }}
    />
  );
}

const SUGGESTED_QUERIES = [
  "What's the root cause of this incident?",
  "Show me the deployment timeline that led to this",
  "What are the immediate remediation steps?",
  "Which other services might be affected?",
  "Generate a runbook for this type of incident",
];

export function InvestigationChat({ incident }: { incident: Incident }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [inputValue, setInputValue] = useState("");

  const incidentContext = `
Incident ID: ${incident.id}
Title: ${incident.title}
Description: ${incident.description}
Severity: ${incident.severity}
Status: ${incident.status}
Service: ${incident.service}
Created: ${incident.createdAt}
Tags: ${incident.tags.join(", ")}
Metrics: ${JSON.stringify(incident.metrics, null, 2)}
Timeline Events:
${incident.timeline
  .map(
    (e) =>
      `  [${e.timestamp}] ${e.type}: ${e.title} - ${e.description}${
        e.metadata ? ` (${JSON.stringify(e.metadata)})` : ""
      }`
  )
  .join("\n")}
`;

  const transport = useMemo(
    () =>
      new TextStreamChatTransport({
        api: "/api/chat",
        body: { incidentContext },
      }),
    [incidentContext]
  );

  const initText = `**Reflex Agent Online** — Incident ${incident.id} loaded.\n\nI've analyzed the initial telemetry for **${incident.title}**. The incident is currently at **${incident.severity.toUpperCase()}** severity with status **${incident.status.toUpperCase()}**.\n\nI have access to the incident timeline, metrics, and service dependency graph. Ask me anything about this incident — I can help with root cause analysis, impact assessment, remediation steps, or generating runbooks.\n\nWhat would you like to investigate?`;

  const { messages, sendMessage, status } = useChat({
    transport,
    messages: [
      {
        id: "system-init",
        role: "assistant" as const,
        content: initText,
        parts: [{ type: "text" as const, text: initText }],
      },
    ] satisfies Array<{ id: string; role: "assistant" | "user"; content: string; parts: Array<{ type: "text"; text: string }> }>,
  });

  const isLoading = status === "streaming" || status === "submitted";

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim() || isLoading) return;
    const msg = inputValue.trim();
    setInputValue("");
    sendMessage({ text: msg });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const getMessageText = (message: (typeof messages)[number]) => {
    if (message.parts) {
      return message.parts
        .filter((p): p is { type: "text"; text: string } => p.type === "text")
        .map((p) => p.text)
        .join("");
    }
    return message.content;
  };

  return (
    <div className="flex h-full flex-col">
      {/* Chat Header */}
      <div className="flex items-center gap-2 border-b border-surface-4 px-4 py-2">
        <div className="flex h-5 w-5 items-center justify-center rounded-md bg-neon-green/10">
          <Sparkles className="h-3 w-3 text-neon-green" />
        </div>
        <span className="font-mono text-[10px] tracking-[0.15em] text-neon-green uppercase">
          AI Investigation Agent
        </span>
        {isLoading && (
          <span className="ml-auto flex items-center gap-1 font-mono text-[10px] text-neon-amber">
            <Loader2 className="h-3 w-3 animate-spin" />
            Analyzing...
          </span>
        )}
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3">
        <AnimatePresence mode="popLayout">
          {messages.map((message) => {
            const text = getMessageText(message);
            const role = message.role as string;
            return (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "mb-4 flex gap-3",
                  role === "user" && "flex-row-reverse"
                )}
              >
                <div
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-md",
                    role === "assistant"
                      ? "bg-neon-green/10"
                      : "bg-neon-blue/10"
                  )}
                >
                  {role === "assistant" ? (
                    <Bot className="h-3.5 w-3.5 text-neon-green" />
                  ) : (
                    <User className="h-3.5 w-3.5 text-neon-blue" />
                  )}
                </div>
                <div
                  className={cn(
                    "max-w-[85%] rounded-lg border px-3 py-2",
                    role === "assistant"
                      ? "border-surface-4 bg-surface-1"
                      : "border-neon-blue/20 bg-neon-blue/5"
                  )}
                >
                  <MarkdownContent content={text} />
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {isLoading && (messages[messages.length - 1]?.role as string) !== "assistant" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-4 flex gap-3"
          >
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-neon-green/10">
              <Bot className="h-3.5 w-3.5 text-neon-green" />
            </div>
            <div className="rounded-lg border border-surface-4 bg-surface-1 px-3 py-2">
              <div className="flex items-center gap-2">
                <Loader2 className="h-3 w-3 animate-spin text-neon-green" />
                <span className="font-mono text-xs text-muted-foreground">
                  Investigating
                  <span className="animate-blink">_</span>
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Suggested queries */}
        {messages.length <= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-2 flex flex-wrap gap-1.5"
          >
            {SUGGESTED_QUERIES.map((query) => (
              <button
                key={query}
                onClick={() => sendMessage({ text: query })}
                className="rounded-md border border-surface-4 bg-surface-2 px-2.5 py-1 font-mono text-[10px] text-muted-foreground transition-colors hover:border-neon-green/30 hover:text-foreground"
              >
                {query}
              </button>
            ))}
          </motion.div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-surface-4 p-3">
        <div className="flex items-end gap-2">
          <Textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about this incident..."
            className="min-h-[36px] max-h-[120px] resize-none border-surface-4 bg-surface-1 font-mono text-xs placeholder:text-muted-foreground/40 focus-visible:ring-neon-green/30"
            rows={1}
          />
          <Button
            type="button"
            size="sm"
            disabled={isLoading || !inputValue.trim()}
            onClick={handleSend}
            className="h-9 w-9 shrink-0 bg-neon-green/10 text-neon-green hover:bg-neon-green/20 disabled:opacity-30"
          >
            {isLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Send className="h-3.5 w-3.5" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
