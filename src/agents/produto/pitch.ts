import type { PesquisadorResult, EstrategistaProdutoResult, NamingResult, PitchResult } from "@/lib/produto-types";
import { chatJson } from "@/agents/client";
import { pitchFinalMessages } from "./prompts";

export async function runPitchFinal(
  briefing: string,
  pesquisa: PesquisadorResult,
  estrategia: EstrategistaProdutoResult,
  naming: NamingResult
): Promise<PitchResult> {
  const raw = await chatJson<Partial<PitchResult>>(
    pitchFinalMessages(briefing, pesquisa, estrategia, naming)
  );
  return {
    nome_escolhido: raw.nome_escolhido ?? "",
    tagline: raw.tagline ?? "",
    pitch_3_linhas: raw.pitch_3_linhas ?? "",
    elevator_pitch: raw.elevator_pitch ?? "",
  };
}
