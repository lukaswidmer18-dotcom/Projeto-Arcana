"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MarketTab from "./MarketTab";
import CopyTab from "./CopyTab";
import ScriptTab from "./ScriptTab";
import SocialTab from "./SocialTab";
import type { AnalistaResult, CopywriterResult, SocialPostsResult, StepView, FeedbackView } from "@/lib/types";
import { downloadMarkdown } from "@/lib/exportMarkdown";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

type TabId = "mercado" | "copy" | "roteiro" | "social";

const TABS: { id: TabId; label: string }[] = [
  { id: "mercado", label: "Mercado" },
  { id: "copy", label: "Copy" },
  { id: "roteiro", label: "Roteiro" },
  { id: "social", label: "Social" },
];

interface Props {
  market: AnalistaResult;
  copy: CopywriterResult;
  social?: SocialPostsResult;
  steps: StepView[];
  feedbacks: FeedbackView[];
  approved: boolean;
  limitReached: boolean;
}

export default function ResultsTabs({
  market,
  copy,
  social,
  approved,
  limitReached,
  steps,
  feedbacks,
}: Props) {
  const reduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<TabId>("mercado");
  const iterations = steps.filter((s) => s.agent === "critico").length;

  void limitReached;

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      className="w-full max-w-2xl mx-auto flex flex-col gap-4"
    >
      {/* Status banner */}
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
            {approved ? "Aprovado" : "Limite de tentativas atingido"}
          </span>
          <span className="text-xs" style={{ color: "var(--arc-body)" }}>
            {iterations} {iterations === 1 ? "iteração" : "iterações"} •{" "}
            {feedbacks.length} {feedbacks.length === 1 ? "revisão" : "revisões"}
          </span>
        </div>
        <button
          onClick={() => downloadMarkdown(market, copy, social)}
          title="Exportar resultados como Markdown"
          style={{
            background: "none",
            border: "1px solid var(--arc-line)",
            cursor: "pointer",
            padding: "4px 10px",
            borderRadius: 2,
            color: "var(--arc-muted)",
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontFamily: "inherit",
            transition: "color 150ms ease, border-color 150ms ease",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "var(--arc-ink)";
            e.currentTarget.style.borderColor = "var(--arc-body)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "var(--arc-muted)";
            e.currentTarget.style.borderColor = "var(--arc-line)";
          }}
        >
          exportar .md
        </button>
      </motion.div>

      {/* Tabs */}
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
            {activeTab === "mercado" && <MarketTab market={market} />}
            {activeTab === "copy" && <CopyTab copy={copy} />}
            {activeTab === "roteiro" && <ScriptTab copy={copy} />}
            {activeTab === "social" && social && <SocialTab social={social} />}
            {activeTab === "social" && !social && (
              <p className="pt-6 text-sm text-center" style={{ color: "var(--arc-muted)" }}>
                Aguardando geração dos posts...
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </Tabs>
    </motion.div>
  );
}
