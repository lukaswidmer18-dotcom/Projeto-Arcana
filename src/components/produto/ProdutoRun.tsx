"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import AgentStep from "@/components/pipeline/AgentStep";
import type { ProdutoStepView, ProdutoFeedbackView, ProdutoPhase } from "@/lib/produto-types";

type TimelineItem =
  | { key: string; type: "step"; data: ProdutoStepView }
  | { key: string; type: "feedback"; data: ProdutoFeedbackView };

const PRODUTO_AGENTS = [
  { id: "pesquisador", label: "PE" },
  { id: "estrategista_produto", label: "ES" },
  { id: "naming", label: "NM" },
  { id: "critico_produto", label: "CR" },
  { id: "pitch_final", label: "PF" },
] as const;

type AgentStatus = "idle" | "running" | "ok" | "fail";

function getAgentStatus(steps: ProdutoStepView[], agentId: string): AgentStatus {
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
  steps: ProdutoStepView[];
  feedbacks: ProdutoFeedbackView[];
  phase: ProdutoPhase;
  error?: string;
}

export default function ProdutoRun({ steps, feedbacks, phase, error }: Props) {
  const reduced = useReducedMotion();
  const timeline: TimelineItem[] = [];
  for (const step of steps) {
    timeline.push({ key: step.id, type: "step", data: step });
    if (step.agent === "critico_produto" && step.status === "fail") {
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
          {PRODUTO_AGENTS.map((agent, i) => {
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
            <motion.div
              key={item.key}
              initial={reduced ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="p-4 rounded-sm"
              style={{
                background: "rgba(218,41,28,0.05)",
                border: "1px solid rgba(218,41,28,0.18)",
              }}
            >
              <p
                className="text-[10px] font-semibold uppercase tracking-[0.18em] mb-2"
                style={{ color: "var(--arc-accent)" }}
              >
                Feedback do Crítico — Tentativa {item.data.iteration}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--arc-body)" }}>
                {item.data.text}
              </p>
            </motion.div>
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
