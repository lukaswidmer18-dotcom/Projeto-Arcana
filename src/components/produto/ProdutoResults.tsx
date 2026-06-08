"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PesquisaTab from "./PesquisaTab";
import PosicionamentoTab from "./PosicionamentoTab";
import NamingTab from "./NamingTab";
import PitchTab from "./PitchTab";
import type { PesquisadorResult, EstrategistaProdutoResult, NamingResult, PitchResult, ProdutoStepView, ProdutoFeedbackView } from "@/lib/produto-types";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

type TabId = "pesquisa" | "posicionamento" | "naming" | "pitch";

const TABS: { id: TabId; label: string }[] = [
  { id: "pesquisa", label: "Pesquisa" },
  { id: "posicionamento", label: "Posicionamento" },
  { id: "naming", label: "Naming" },
  { id: "pitch", label: "Pitch" },
];

interface Props {
  pesquisa: PesquisadorResult;
  estrategia: EstrategistaProdutoResult;
  naming: NamingResult;
  pitch: PitchResult;
  steps: ProdutoStepView[];
  feedbacks: ProdutoFeedbackView[];
  approved: boolean;
  limitReached: boolean;
}

export default function ProdutoResults({
  pesquisa,
  estrategia,
  naming,
  pitch,
  steps,
  feedbacks,
  approved,
  limitReached,
}: Props) {
  const reduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<TabId>("pitch");
  const iterations = steps.filter((s) => s.agent === "critico_produto").length;

  void limitReached;

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      className="w-full max-w-2xl mx-auto flex flex-col gap-4"
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, scale: 0.97, y: -4 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="flex items-center gap-3 px-4 py-3 rounded-sm border"
        style={{
          background: approved ? "rgba(34,197,94,0.06)" : "rgba(218,41,28,0.06)",
          borderColor: approved ? "rgba(34,197,94,0.2)" : "rgba(218,41,28,0.2)",
        }}
      >
        <span style={{ color: approved ? "var(--arc-success)" : "var(--arc-accent)", fontSize: 16 }}>
          {approved ? "✓" : "◈"}
        </span>
        <div className="flex flex-col gap-0.5 flex-1">
          <span
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: approved ? "var(--arc-success)" : "var(--arc-accent)", letterSpacing: "0.15em" }}
          >
            {approved ? "Naming aprovado" : "Limite de tentativas atingido"}
          </span>
          <span className="text-xs" style={{ color: "var(--arc-body)" }}>
            {iterations} {iterations === 1 ? "iteração" : "iterações"} •{" "}
            {feedbacks.length} {feedbacks.length === 1 ? "revisão" : "revisões"}
          </span>
        </div>
      </motion.div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabId)}>
        <TabsList
          variant="line"
          className="w-full justify-start gap-0 border-b rounded-none bg-transparent pb-0"
          style={{ borderColor: "var(--arc-line)" }}
        >
          {TABS.map(({ id, label }) => (
            <TabsTrigger
              key={id}
              value={id}
              className="text-[11px] uppercase tracking-[0.15em] px-4 py-2 rounded-none border-b-2 border-transparent data-active:border-arc-accent data-active:text-arc-ink"
              style={{ color: "var(--arc-body)" }}
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE }}
          >
            {activeTab === "pesquisa" && <PesquisaTab pesquisa={pesquisa} />}
            {activeTab === "posicionamento" && <PosicionamentoTab estrategia={estrategia} />}
            {activeTab === "naming" && <NamingTab naming={naming} />}
            {activeTab === "pitch" && <PitchTab pitch={pitch} />}
          </motion.div>
        </AnimatePresence>
      </Tabs>
    </motion.div>
  );
}
