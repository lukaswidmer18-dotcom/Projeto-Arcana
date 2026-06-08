"use client";

import { motion, useReducedMotion } from "framer-motion";
import CopyButton from "@/components/ui/CopyButton";
import type { CopywriterResult } from "@/lib/types";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: EASE } } };

const SCRIPT_SECTIONS = [
  { key: "gancho" as const, label: "Gancho", accent: true },
  { key: "corpo" as const, label: "Corpo", accent: false },
  { key: "cta" as const, label: "CTA", accent: true },
];

interface Props {
  copy: CopywriterResult;
}

export default function ScriptTab({ copy }: Props) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="flex flex-col gap-3 py-5"
      variants={container}
      initial={reduced ? false : "hidden"}
      animate="show"
    >
      {SCRIPT_SECTIONS.map(({ key, label, accent }) => (
        <motion.div
          key={key}
          variants={item}
          className="p-4 rounded-sm"
          style={{
            background: "var(--arc-bg-2)",
            borderTop: "1px solid var(--arc-line)",
            borderRight: "1px solid var(--arc-line)",
            borderBottom: "1px solid var(--arc-line)",
            borderLeft: accent ? "2px solid var(--arc-accent)" : "2px solid var(--arc-line)",
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <p
              className="text-[10px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: accent ? "var(--arc-accent)" : "var(--arc-body)" }}
            >
              {label}
            </p>
            <CopyButton text={copy.roteiro_video[key]} />
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "var(--arc-ink)" }}>
            {copy.roteiro_video[key]}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
}
