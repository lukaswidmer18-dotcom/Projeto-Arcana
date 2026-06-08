"use client";

import { useReducedMotion } from "framer-motion";

interface Props {
  active?: boolean;
}

export default function LiveDot({ active = true }: Props) {
  const reduced = useReducedMotion();
  return (
    <span
      className="inline-block rounded-full flex-shrink-0"
      style={{
        width: 6,
        height: 6,
        background: active ? "var(--arc-accent)" : "var(--arc-muted)",
        animation: active && !reduced ? "pulse-dot 1.2s ease-in-out infinite" : "none",
      }}
    />
  );
}
