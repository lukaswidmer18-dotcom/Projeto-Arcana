import type { CopywriterResult, CriticoResult } from "@/lib/types";
import { chatJson } from "./client";
import { criticoMessages } from "./prompts";

export async function runCritico(
  briefing: string,
  copiaGerada: CopywriterResult
): Promise<CriticoResult> {
  const raw = await chatJson<Partial<CriticoResult>>(criticoMessages(briefing, copiaGerada));
  return {
    status: raw.status === "APPROVED" ? "APPROVED" : "REJECTED",
    feedback_ajuste: raw.feedback_ajuste ?? "",
  };
}
