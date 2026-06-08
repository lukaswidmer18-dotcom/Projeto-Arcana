import type { AnalistaResult, EstrategistaResult } from "@/lib/types";
import { chatJson } from "./client";
import { estrategistaMessages } from "./prompts";

export async function runEstratategista(
  briefing: string,
  dadosMercado: AnalistaResult
): Promise<EstrategistaResult> {
  const raw = await chatJson<Partial<EstrategistaResult>>(
    estrategistaMessages(briefing, dadosMercado)
  );
  return {
    tom_de_voz: raw.tom_de_voz ?? "",
    canais_prioritarios: Array.isArray(raw.canais_prioritarios) ? raw.canais_prioritarios : [],
    angulos_campanha: Array.isArray(raw.angulos_campanha) ? raw.angulos_campanha : [],
    mensagem_central: raw.mensagem_central ?? "",
  };
}
