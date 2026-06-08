import type { PesquisadorResult } from "@/lib/produto-types";
import { chatJson } from "@/agents/client";
import { pesquisadorMessages } from "./prompts";

export async function runPesquisador(briefing: string): Promise<PesquisadorResult> {
  const raw = await chatJson<Partial<PesquisadorResult>>(pesquisadorMessages(briefing));
  return {
    mercado_overview: raw.mercado_overview ?? "",
    concorrentes: Array.isArray(raw.concorrentes) ? raw.concorrentes : [],
    publico_alvo: raw.publico_alvo ?? "",
    dores_principais: Array.isArray(raw.dores_principais) ? raw.dores_principais : [],
    oportunidade: raw.oportunidade ?? "",
  };
}
