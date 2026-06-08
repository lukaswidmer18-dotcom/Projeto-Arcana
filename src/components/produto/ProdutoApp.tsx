"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useProduto } from "@/hooks/useProduto";
import Header from "@/components/shell/Header";
import BriefingPanel from "@/components/shell/BriefingPanel";
import ProdutoIdle from "./ProdutoIdle";
import ProdutoRun from "./ProdutoRun";
import ProdutoResults from "./ProdutoResults";
import type { PipelinePhase } from "@/lib/types";

const phaseTransition = { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };

export default function ProdutoApp() {
  const [briefing, setBriefing] = useState("");
  const { state, loading, start, reset } = useProduto();

  function handleSubmit() {
    const trimmed = briefing.trim();
    if (trimmed) start(trimmed);
  }

  function handleReset() {
    reset();
    setBriefing("");
  }

  const showProdutoRun =
    state.phase === "running" ||
    (state.phase === "error" && state.steps.length > 0);

  const isDone =
    state.phase === "done" &&
    state.pesquisa &&
    state.estrategia &&
    state.naming &&
    state.pitch;

  const phaseKey =
    state.phase === "idle" ? "idle"
    : showProdutoRun ? "run"
    : isDone ? "done"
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
          phase={state.phase as PipelinePhase}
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
              {state.phase === "idle" && <ProdutoIdle />}

              {showProdutoRun && (
                <ProdutoRun
                  steps={state.steps}
                  feedbacks={state.feedbacks}
                  phase={state.phase}
                  error={state.error}
                />
              )}

              {isDone && state.pesquisa && state.estrategia && state.naming && state.pitch && (
                <ProdutoResults
                  pesquisa={state.pesquisa}
                  estrategia={state.estrategia}
                  naming={state.naming}
                  pitch={state.pitch}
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
