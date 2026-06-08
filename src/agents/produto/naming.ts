import type { PesquisadorResult, EstrategistaProdutoResult, NamingResult, NomeOpcao } from "@/lib/produto-types";
import { chatJson } from "@/agents/client";
import { namingMessages } from "./prompts";

export async function runNaming(
  briefing: string,
  pesquisa: PesquisadorResult,
  estrategia: EstrategistaProdutoResult,
  feedbackCritico: string = ""
): Promise<NamingResult> {
  const raw = await chatJson<{ nomes?: NomeOpcao[]; taglines?: string[] }>(
    namingMessages(briefing, pesquisa, estrategia, feedbackCritico)
  );
  return {
    nomes: Array.isArray(raw.nomes)
      ? raw.nomes.map((n) => ({ nome: n.nome ?? "", rationale: n.rationale ?? "" }))
      : [],
    taglines: Array.isArray(raw.taglines) ? raw.taglines : [],
  };
}
