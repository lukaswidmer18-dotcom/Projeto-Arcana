"use client";

import { motion, useReducedMotion } from "framer-motion";
import CopyButton from "@/components/ui/CopyButton";
import type { AnalistaResult } from "@/lib/types";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const container = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: EASE } } };

interface Props {
  market: AnalistaResult;
}

export default function MarketTab({ market }: Props) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="flex flex-col gap-6 py-5"
      variants={container}
      initial={reduced ? false : "hidden"}
      animate="show"
    >
      {/* Público-alvo */}
      <motion.section variants={item}>
        <div className="flex items-center justify-between mb-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--arc-body)" }}>
            Público-alvo
          </p>
          <CopyButton text={market.publico_alvo} />
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "var(--arc-ink)" }}>
          {market.publico_alvo}
        </p>
      </motion.section>

      {/* Dores */}
      <motion.section variants={item}>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: "var(--arc-body)" }}>
          3 Maiores Dores
        </p>
        <div className="flex flex-col gap-2">
          {market.tres_maiores_dores.map((dor, i) => (
            <motion.div
              key={i}
              variants={item}
              className="flex gap-4 p-3.5 rounded-sm border"
              style={{ background: "var(--arc-bg-2)", borderColor: "var(--arc-line)" }}
            >
              <span
                className="text-lg font-bold tabular-nums leading-none flex-shrink-0 pt-0.5"
                style={{ color: "var(--arc-muted)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--arc-ink)" }}>
                {dor}
              </p>
              <CopyButton text={dor} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Proposta de valor */}
      <motion.section variants={item}>
        <div className="flex items-center justify-between mb-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--arc-body)" }}>
            Proposta de Valor
          </p>
          <CopyButton text={market.proposta_valor_sugerida} />
        </div>
        <div
          className="p-4 rounded-sm"
          style={{
            background: "var(--arc-bg-2)",
            borderTop: "1px solid var(--arc-line)",
            borderRight: "1px solid var(--arc-line)",
            borderBottom: "1px solid var(--arc-line)",
            borderLeft: "2px solid var(--arc-accent)",
          }}
        >
          <p className="text-sm leading-relaxed" style={{ color: "var(--arc-ink)" }}>
            {market.proposta_valor_sugerida}
          </p>
        </div>
      </motion.section>
    </motion.div>
  );
}
