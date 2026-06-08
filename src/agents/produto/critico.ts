import type { NamingResult, EstrategistaProdutoResult, CriticoProdutoResult } from "@/lib/produto-types";
import { chatJson } from "@/agents/client";
import { criticoProdutoMessages } from "./prompts";

export async function runCriticoProduto(
  briefing: string,
  naming: NamingResult,
  estrategia: EstrategistaProdutoResult
): Promise<CriticoProdutoResult> {
  const raw = await chatJson<Partial<CriticoProdutoResult>>(
    criticoProdutoMessages(briefing, naming, estrategia)
  );
  return {
    status: raw.status === "APPROVED" ? "APPROVED" : "REJECTED",
    feedback: raw.feedback ?? "",
  };
}
