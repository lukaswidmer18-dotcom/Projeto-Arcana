import type { PesquisadorResult, EstrategistaProdutoResult } from "@/lib/produto-types";
import { chatJson } from "@/agents/client";
import { estrategistaProdutoMessages } from "./prompts";

export async function runEstrategistaProduto(
  briefing: string,
  pesquisa: PesquisadorResult
): Promise<EstrategistaProdutoResult> {
  const raw = await chatJson<Partial<EstrategistaProdutoResult>>(
    estrategistaProdutoMessages(briefing, pesquisa)
  );
  return {
    posicionamento: raw.posicionamento ?? "",
    proposta_valor: raw.proposta_valor ?? "",
    diferencial: raw.diferencial ?? "",
    categoria_mercado: raw.categoria_mercado ?? "",
  };
}
