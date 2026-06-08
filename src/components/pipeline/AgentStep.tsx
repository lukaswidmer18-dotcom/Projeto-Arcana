"use client";

import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import LiveDot from "./LiveDot";
import type { StepView } from "@/lib/types";

const AGENT_LABEL: Record<string, string> = {
  analista: "Analista",
  estrategista: "Estrategista",
  copywriter: "Copywriter",
  critico: "Crítico",
  social_media: "Social Media",
  pesquisador: "Pesquisador",
  estrategista_produto: "Estrategista",
  naming: "Naming",
  critico_produto: "Crítico",
  pitch_final: "Pitch",
};

const LEFT_BORDER: Record<string, string> = {
  running: "var(--arc-accent)",
  ok: "var(--arc-success)",
  fail: "#ef4444",
};

interface Props {
  step: StepView;
}

export default function AgentStep({ step }: Props) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, x: -4 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      layout
      className="relative flex items-start gap-3 p-3.5 rounded-sm overflow-hidden"
      style={{
        background: "var(--arc-bg-2)",
        borderTop: "1px solid var(--arc-line)",
        borderRight: "1px solid var(--arc-line)",
        borderBottom: "1px solid var(--arc-line)",
        borderLeft: `2px solid ${LEFT_BORDER[step.status] ?? "var(--arc-line)"}`,
        transition: "border-left-color 300ms ease",
      }}
    >
      <AnimatePresence>
        {step.status === "running" && !reduced && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.05, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ background: "var(--arc-accent)" }}
          />
        )}
      </AnimatePresence>
      <div className="mt-0.5 flex-shrink-0 relative z-10">
        {step.status === "running" && <LiveDot active />}
        {step.status === "ok" && (
          <span style={{ color: "var(--arc-success)", fontSize: 13, lineHeight: 1 }}>✓</span>
        )}
        {step.status === "fail" && (
          <span style={{ color: "#ef4444", fontSize: 13, lineHeight: 1 }}>✕</span>
        )}
      </div>

      <div className="flex flex-col gap-1 flex-1 min-w-0 relative z-10">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className="text-[10px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: "var(--arc-body)" }}
          >
            {AGENT_LABEL[step.agent] ?? step.agent}
          </span>

          {step.tag && (
            <span
              className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-sm"
              style={{
                background:
                  step.tag === "APROVADO"
                    ? "rgba(34,197,94,0.1)"
                    : "rgba(239,68,68,0.1)",
                color: step.tag === "APROVADO" ? "var(--arc-success)" : "#ef4444",
                letterSpacing: "0.1em",
              }}
            >
              {step.tag}
            </span>
          )}

          {step.iteration > 0 && (
            <span
              className="text-[10px] ml-auto tabular-nums"
              style={{ color: "var(--arc-muted)" }}
            >
              #{step.iteration}
            </span>
          )}
        </div>

        <span
          className="text-sm"
          style={{ color: step.status === "fail" ? "#ef4444" : "var(--arc-ink)" }}
        >
          {step.label}
        </span>

        {step.detail && (
          <span className="text-xs" style={{ color: "var(--arc-body)" }}>
            {step.detail}
          </span>
        )}
      </div>
    </motion.div>
  );
}
