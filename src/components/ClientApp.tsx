"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePipeline } from "@/hooks/usePipeline";
import Header from "@/components/shell/Header";
import BriefingPanel from "@/components/shell/BriefingPanel";
import PipelineIdle from "@/components/pipeline/PipelineIdle";
import PipelineRun from "@/components/pipeline/PipelineRun";
import ResultsTabs from "@/components/results/ResultsTabs";

const phaseTransition = { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };

export default function ClientApp() {
  const [briefing, setBriefing] = useState("");
  const { state, loading, start, reset } = usePipeline();

  function handleSubmit() {
    const trimmed = briefing.trim();
    if (trimmed) start(trimmed);
  }

  function handleReset() {
    reset();
    setBriefing("");
  }

  const showPipelineRun =
    state.phase === "running" ||
    (state.phase === "error" && state.steps.length > 0);

  const phaseKey =
    state.phase === "idle" ? "idle"
    : showPipelineRun ? "run"
    : state.phase === "done" && state.copy && state.market ? "done"
    : "error-empty";

  return (
    <div
      className="flex flex-col h-full overflow-hidden"
      style={{ background: "var(--arc-bg-0)" }}
    >
      <Header />

      <div className="flex flex-1 overflow-hidden">
        <BriefingPanel
          briefing={briefing}
          onChange={setBriefing}
          onSubmit={handleSubmit}
          loading={loading}
          phase={state.phase}
          onReset={handleReset}
        />

        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={phaseKey}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={phaseTransition}
              className="min-h-full p-8"
            >
              {state.phase === "idle" && <PipelineIdle />}

              {showPipelineRun && (
                <PipelineRun
                  steps={state.steps}
                  feedbacks={state.feedbacks}
                  phase={state.phase}
                  error={state.error}
                />
              )}

              {state.phase === "done" && state.copy && state.market && (
                <ResultsTabs
                  market={state.market}
                  copy={state.copy}
                  social={state.social}
                  steps={state.steps}
                  feedbacks={state.feedbacks}
                  approved={state.approved}
                  limitReached={state.limitReached}
                />
              )}

              {state.phase === "error" && state.steps.length === 0 && (
                <div className="w-full max-w-2xl mx-auto">
                  <div
                    className="p-5 rounded-sm"
                    style={{
                      background: "rgba(239,68,68,0.07)",
                      border: "1px solid rgba(239,68,68,0.2)",
                    }}
                  >
                    <p
                      className="text-xs font-semibold uppercase tracking-wider mb-2"
                      style={{ color: "#ef4444" }}
                    >
                      Erro
                    </p>
                    <p className="text-sm" style={{ color: "var(--arc-body)" }}>
                      {state.error}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
