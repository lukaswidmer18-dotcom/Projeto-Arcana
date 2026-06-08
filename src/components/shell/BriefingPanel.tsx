"use client";

import { type KeyboardEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MODEL, MAX_TENTATIVAS } from "@/lib/constants";
import type { PipelinePhase } from "@/lib/types";

interface Props {
  briefing: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  loading: boolean;
  phase: PipelinePhase;
  onReset: () => void;
}

export default function BriefingPanel({
  briefing,
  onChange,
  onSubmit,
  loading,
  phase,
  onReset,
}: Props) {
  const reduced = useReducedMotion();
  const [btnHover, setBtnHover] = useState(false);
  const isRunning = loading || phase === "running";
  const isDone = phase === "done" || phase === "error";

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      if (!isRunning && briefing.trim()) onSubmit();
    }
  }

  return (
    <motion.aside
      initial={reduced ? false : { x: -16, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col flex-shrink-0 h-full overflow-hidden"
      style={{
        width: 320,
        background: "var(--arc-bg-1)",
        borderRight: "1px solid var(--arc-line)",
      }}
    >
      <div
        className="px-5 py-4 flex-shrink-0 border-b"
        style={{ borderColor: "var(--arc-line)" }}
      >
        <p
          className="text-[10px] font-medium uppercase tracking-[0.2em]"
          style={{ color: "var(--arc-body)" }}
        >
          Briefing
        </p>
      </div>

      <div className="flex-1 flex flex-col px-5 pt-4 pb-2 overflow-hidden">
        <textarea
          value={briefing}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isRunning}
          placeholder={
            "Descreva o seu negócio, público-alvo e objetivos de marketing...\n\nEx: Somos uma academia premium voltada para executivos de 35-55 anos em São Paulo..."
          }
          className="flex-1 resize-none text-sm leading-relaxed outline-none placeholder:text-[var(--arc-muted)] disabled:opacity-50"
          style={{
            background: "transparent",
            color: "var(--arc-ink)",
            border: "none",
            minHeight: 0,
          }}
        />
      </div>

      <div className="px-5 pb-3 flex-shrink-0 flex flex-col gap-1.5">
        <span
          className="text-[11px] tabular-nums"
          style={{
            color: briefing.length > 5500 ? "var(--arc-accent)" : "var(--arc-muted)",
          }}
        >
          {briefing.length} / 6000
        </span>
        <div
          style={{
            height: 2,
            background: "var(--arc-bg-3)",
            borderRadius: 1,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${Math.min((briefing.length / 6000) * 100, 100)}%`,
              background: briefing.length > 5500 ? "var(--arc-accent)" : "var(--arc-line-hi)",
              borderRadius: 1,
              transition: "width 80ms ease, background 200ms ease",
            }}
          />
        </div>
      </div>

      <div
        className="px-5 pt-3 pb-4 flex-shrink-0 flex flex-col gap-2 border-t"
        style={{ borderColor: "var(--arc-line)" }}
      >
        {isDone ? (
          <button
            onClick={onReset}
            className="w-full py-2.5 text-sm font-semibold tracking-wider uppercase rounded-sm"
            style={{
              background: "var(--arc-bg-3)",
              color: "var(--arc-ink)",
              border: "1px solid var(--arc-line-hi)",
              transition: "background 130ms ease",
            }}
          >
            Nova Análise
          </button>
        ) : (
          <button
            onClick={onSubmit}
            disabled={isRunning || !briefing.trim()}
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
            className="w-full py-2.5 text-sm font-semibold tracking-wider uppercase rounded-sm disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: isRunning
                ? "var(--arc-accent-hover)"
                : btnHover && !isRunning && briefing.trim()
                ? "var(--arc-accent-hover)"
                : "var(--arc-accent)",
              color: "#fff",
              boxShadow:
                btnHover && !isRunning && briefing.trim()
                  ? "0 0 18px var(--arc-accent-glow)"
                  : "none",
              transition: "background 130ms ease, box-shadow 150ms ease",
            }}
          >
            {isRunning ? (
              <span className="flex items-center justify-center gap-2">
                <span
                  style={{
                    display: "inline-block",
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#fff",
                    animation: "pulse-dot 1.2s ease-in-out infinite",
                  }}
                />
                Processando...
              </span>
            ) : (
              "◈ Iniciar Análise"
            )}
          </button>
        )}
      </div>

      <div className="px-5 pb-4 flex-shrink-0 flex flex-col gap-1.5">
        <div className="flex justify-between">
          <span
            className="text-[11px] uppercase tracking-wider"
            style={{ color: "var(--arc-muted)", letterSpacing: "0.12em" }}
          >
            Modelo
          </span>
          <span className="text-[11px]" style={{ color: "var(--arc-body)" }}>
            {MODEL.split("-").slice(0, 2).join("-")}
          </span>
        </div>
        <div className="flex justify-between">
          <span
            className="text-[11px] uppercase tracking-wider"
            style={{ color: "var(--arc-muted)", letterSpacing: "0.12em" }}
          >
            Iterações
          </span>
          <span className="text-[11px]" style={{ color: "var(--arc-body)" }}>
            máx. {MAX_TENTATIVAS}
          </span>
        </div>
        <p className="text-[10px] mt-1" style={{ color: "var(--arc-muted)" }}>
          ⌘ + Enter para enviar
        </p>
      </div>
    </motion.aside>
  );
}
