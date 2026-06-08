"use client";

import type { PesquisadorResult } from "@/lib/produto-types";

interface Props {
  pesquisa: PesquisadorResult;
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <p
        className="text-[10px] font-semibold uppercase tracking-[0.18em]"
        style={{ color: "var(--arc-body)" }}
      >
        {label}
      </p>
      {children}
    </div>
  );
}

export default function PesquisaTab({ pesquisa }: Props) {
  return (
    <div className="flex flex-col gap-6 pt-5">
      <Section label="Visão geral do mercado">
        <p className="text-sm leading-relaxed" style={{ color: "var(--arc-ink)" }}>
          {pesquisa.mercado_overview}
        </p>
      </Section>

      <Section label="Público-alvo">
        <p className="text-sm leading-relaxed" style={{ color: "var(--arc-ink)" }}>
          {pesquisa.publico_alvo}
        </p>
      </Section>

      <Section label="Dores principais">
        <ul className="flex flex-col gap-2">
          {pesquisa.dores_principais.map((dor, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed">
              <span style={{ color: "var(--arc-accent)", flexShrink: 0 }}>◈</span>
              <span style={{ color: "var(--arc-ink)" }}>{dor}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Concorrentes">
        <div className="flex flex-wrap gap-2">
          {pesquisa.concorrentes.map((c, i) => (
            <span
              key={i}
              className="text-xs px-2.5 py-1 rounded-sm"
              style={{
                background: "var(--arc-bg-3)",
                border: "1px solid var(--arc-line)",
                color: "var(--arc-body)",
              }}
            >
              {c}
            </span>
          ))}
        </div>
      </Section>

      <Section label="Oportunidade">
        <p
          className="text-sm leading-relaxed p-4 rounded-sm"
          style={{
            background: "rgba(218,41,28,0.05)",
            border: "1px solid rgba(218,41,28,0.15)",
            color: "var(--arc-ink)",
          }}
        >
          {pesquisa.oportunidade}
        </p>
      </Section>
    </div>
  );
}
