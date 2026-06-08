"use client";

import type { PitchResult } from "@/lib/produto-types";

interface Props {
  pitch: PitchResult;
}

export default function PitchTab({ pitch }: Props) {
  return (
    <div className="flex flex-col gap-6 pt-5">
      <div className="flex flex-col gap-2 items-center py-6 text-center">
        <p
          className="text-3xl font-bold tracking-tight"
          style={{ color: "var(--arc-ink)" }}
        >
          {pitch.nome_escolhido}
        </p>
        <p
          className="text-sm italic"
          style={{ color: "var(--arc-body)" }}
        >
          &ldquo;{pitch.tagline}&rdquo;
        </p>
      </div>

      <div
        className="flex flex-col gap-3 p-5 rounded-sm"
        style={{ background: "var(--arc-bg-2)", border: "1px solid var(--arc-line)" }}
      >
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: "var(--arc-body)" }}
        >
          Pitch de 3 linhas
        </p>
        <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: "var(--arc-ink)" }}>
          {pitch.pitch_3_linhas}
        </p>
      </div>

      <div
        className="flex flex-col gap-3 p-5 rounded-sm"
        style={{
          background: "rgba(218,41,28,0.05)",
          border: "1px solid rgba(218,41,28,0.15)",
          borderLeft: "2px solid var(--arc-accent)",
        }}
      >
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: "var(--arc-accent)" }}
        >
          Elevator pitch (30 segundos)
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--arc-ink)" }}>
          {pitch.elevator_pitch}
        </p>
      </div>
    </div>
  );
}
