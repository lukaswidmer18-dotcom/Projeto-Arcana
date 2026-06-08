"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { FeedbackView } from "@/lib/types";

interface Props {
  feedback: FeedbackView;
}

export default function FeedbackCard({ feedback }: Props) {
  const reduced = useReducedMotion();

  return (
    <motion.div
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
        Feedback do Crítico — Tentativa {feedback.iteration}
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--arc-body)" }}>
        {feedback.text}
      </p>
    </motion.div>
  );
}
