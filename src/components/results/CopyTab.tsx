"use client";

import { motion, useReducedMotion } from "framer-motion";
import CopyButton from "@/components/ui/CopyButton";
import type { CopywriterResult } from "@/lib/types";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const container = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: EASE } } };

interface Props {
  copy: CopywriterResult;
}

export default function CopyTab({ copy }: Props) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="flex flex-col gap-6 py-5"
      variants={container}
      initial={reduced ? false : "hidden"}
      animate="show"
    >
      {/* Posicionamento */}
      <motion.section variants={item}>
        <div className="flex items-center justify-between mb-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--arc-body)" }}>
            Posicionamento
          </p>
          <CopyButton text={copy.posicionamento} />
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "var(--arc-ink)" }}>
          {copy.posicionamento}
        </p>
      </motion.section>

      {/* Slogans */}
      <motion.section variants={item}>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: "var(--arc-body)" }}>
          Slogans
        </p>
        <div className="flex flex-col gap-2">
          {copy.slogans.map((slogan, i) => (
            <motion.div
              key={i}
              variants={item}
              className="flex items-center gap-4 p-4 rounded-sm border"
              style={{ background: "var(--arc-bg-2)", borderColor: "var(--arc-line)" }}
            >
              <span
                className="text-[10px] font-bold tabular-nums flex-shrink-0"
                style={{ color: "var(--arc-accent)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-sm font-medium italic leading-snug flex-1" style={{ color: "var(--arc-ink)" }}>
                &ldquo;{slogan}&rdquo;
              </p>
              <CopyButton text={slogan} />
            </motion.div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}
