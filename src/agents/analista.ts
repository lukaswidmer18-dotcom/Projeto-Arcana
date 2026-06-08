import type { AnalistaResult } from "@/lib/types";
import { chatJson } from "./client";
import { analistaMessages } from "./prompts";

export async function runAnalista(briefing: string): Promise<AnalistaResult> {
  const raw = await chatJson<Partial<AnalistaResult>>(analistaMessages(briefing));
  return {
    publico_alvo: raw.publico_alvo ?? "",
    tres_maiores_dores: Array.isArray(raw.tres_maiores_dores) ? raw.tres_maiores_dores : [],
    proposta_valor_sugerida: raw.proposta_valor_sugerida ?? "",
  };
}
