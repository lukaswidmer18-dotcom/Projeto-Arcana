"use client";

import type { NamingResult } from "@/lib/produto-types";

interface Props {
  naming: NamingResult;
}

export default function NamingTab({ naming }: Props) {
  return (
    <div className="flex flex-col gap-6 pt-5">
      <div className="flex flex-col gap-3">
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: "var(--arc-body)" }}
        >
          Nomes propostos
        </p>
        <div className="flex flex-col gap-2.5">
          {naming.nomes.map((item, i) => (
            <div
              key={i}
              className="flex flex-col gap-1.5 p-4 rounded-sm"
              style={{ background: "var(--arc-bg-2)", border: "1px solid var(--arc-line)" }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="text-[10px] font-bold tabular-nums tracking-[0.2em]"
                  style={{ color: "var(--arc-muted)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-base font-semibold" style={{ color: "var(--arc-ink)" }}>
                  {item.nome}
                </span>
              </div>
              <p className="text-xs leading-relaxed ml-8" style={{ color: "var(--arc-body)" }}>
                {item.rationale}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: "var(--arc-body)" }}
        >
          Taglines
        </p>
        <div className="flex flex-col gap-2">
          {naming.taglines.map((tagline, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3.5 rounded-sm"
              style={{
                background: "var(--arc-bg-1)",
                border: "1px solid var(--arc-line)",
                borderLeft: "2px solid var(--arc-accent)",
              }}
            >
              <span className="text-sm italic" style={{ color: "var(--arc-ink)" }}>
                &ldquo;{tagline}&rdquo;
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
