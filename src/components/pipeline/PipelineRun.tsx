"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import AgentStep from "./AgentStep";
import FeedbackCard from "./FeedbackCard";
import type { StepView, FeedbackView, PipelinePhase } from "@/lib/types";

type TimelineItem =
  | { key: string; type: "step"; data: StepView }
  | { key: string; type: "feedback"; data: FeedbackView };

const PIPELINE_AGENTS = [
  { id: "analista", label: "AN" },
  { id: "estrategista", label: "ES" },
  { id: "copywriter", label: "CW" },
  { id: "critico", label: "CR" },
  { id: "social_media", label: "SM" },
] as const;

type AgentStatus = "idle" | "running" | "ok" | "fail";

function getAgentStatus(steps: StepView[], agentId: string): AgentStatus {
  const agentSteps = steps.filter((s) => s.agent === agentId);
  if (agentSteps.length === 0) return "idle";
  const last = agentSteps[agentSteps.length - 1];
  if (agentSteps.some((s) => s.status === "ok")) return "ok";
  return last.status as AgentStatus;
}

const STATUS_COLOR: Record<AgentStatus, string> = {
  idle: "var(--arc-bg-3)",
  running: "var(--arc-accent)",
  ok: "var(--arc-success)",
  fail: "#ef4444",
};

interface Props {
  steps: StepView[];
  feedbacks: FeedbackView[];
  phase: PipelinePhase;
  error?: string;
}

export default function PipelineRun({ steps, feedbacks, phase, error }: Props) {
  const reduced = useReducedMotion();
  const timeline: TimelineItem[] = [];
  for (const step of steps) {
    timeline.push({ key: step.id, type: "step", data: step });
    if (step.agent === "critico" && step.status === "fail") {
      const fb = feedbacks.find((f) => f.iteration === step.iteration);
      if (fb) timeline.push({ key: `fb-${fb.iteration}`, type: "feedback", data: fb });
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-2">
      <div className="flex items-center justify-between mb-2">
        <p
          className="text-[10px] font-medium uppercase tracking-[0.2em]"
          style={{ color: "var(--arc-body)" }}
        >
          {phase === "running" ? "Executando pipeline..." : "Erro no pipeline"}
        </p>

        <div className="flex items-center gap-1.5">
          {PIPELINE_AGENTS.map((agent, i) => {
            const status = getAgentStatus(steps, agent.id);
            const isRunning = status === "running";
            return (
              <div key={agent.id} className="flex items-center gap-1.5">
                {i > 0 && (
                  <div
                    style={{
                      width: 12,
                      height: 1,
                      background: status === "idle" ? "var(--arc-line)" : STATUS_COLOR[status],
                      transition: "background 400ms ease",
                      opacity: status === "idle" ? 0.5 : 1,
                    }}
                  />
                )}
                <motion.div
                  title={agent.id}
                  animate={isRunning && !reduced ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                  transition={isRunning ? { duration: 1.2, repeat: Infinity, ease: "easeInOut" } : {}}
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: STATUS_COLOR[status],
                    transition: "background 400ms ease",
                    boxShadow: isRunning ? "0 0 6px var(--arc-accent-glow)" : "none",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {timeline.map((item) =>
          item.type === "step" ? (
            <AgentStep key={item.key} step={item.data} />
          ) : (
            <FeedbackCard key={item.key} feedback={item.data} />
          )
        )}
      </AnimatePresence>

      {phase === "error" && error && (
        <div
          className="p-4 rounded-sm mt-2"
          style={{
            background: "rgba(239,68,68,0.07)",
            border: "1px solid rgba(239,68,68,0.2)",
          }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "#ef4444" }}>
            Erro
          </p>
          <p className="text-sm" style={{ color: "var(--arc-body)" }}>
            {error}
          </p>
        </div>
      )}
    </div>
  );
}
