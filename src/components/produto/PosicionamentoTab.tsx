"use client";

import type { EstrategistaProdutoResult } from "@/lib/produto-types";

interface Props {
  estrategia: EstrategistaProdutoResult;
}

function Card({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="flex flex-col gap-2 p-4 rounded-sm"
      style={{ background: "var(--arc-bg-2)", border: "1px solid var(--arc-line)" }}
    >
      <p
        className="text-[10px] font-semibold uppercase tracking-[0.18em]"
        style={{ color: "var(--arc-body)" }}
      >
        {label}
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--arc-ink)" }}>
        {value}
      </p>
    </div>
  );
}

export default function PosicionamentoTab({ estrategia }: Props) {
  return (
    <div className="flex flex-col gap-3 pt-5">
      <div
        className="flex flex-col gap-2 p-4 rounded-sm"
        style={{
          background: "rgba(218,41,28,0.05)",
          border: "1px solid rgba(218,41,28,0.2)",
          borderLeft: "2px solid var(--arc-accent)",
        }}
      >
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: "var(--arc-accent)" }}
        >
          Categoria de mercado
        </p>
        <p className="text-sm font-medium" style={{ color: "var(--arc-ink)" }}>
          {estrategia.categoria_mercado}
        </p>
      </div>

      <Card label="Posicionamento" value={estrategia.posicionamento} />
      <Card label="Proposta de valor" value={estrategia.proposta_valor} />
      <Card label="Diferencial competitivo" value={estrategia.diferencial} />
    </div>
  );
}
