import type { AnalistaResult, EstrategistaResult, CopywriterResult } from "@/lib/types";
import { chatJson } from "./client";
import { copywriterMessages } from "./prompts";

export async function runCopywriter(
  briefing: string,
  dadosMercado: AnalistaResult,
  estrategia: EstrategistaResult,
  feedbackCritico: string = ""
): Promise<CopywriterResult> {
  type RawCopy = Partial<Omit<CopywriterResult, "roteiro_video">> & {
    roteiro_video?: Partial<CopywriterResult["roteiro_video"]>;
  };
  const raw = await chatJson<RawCopy>(
    copywriterMessages(briefing, dadosMercado, estrategia, feedbackCritico)
  );
  return {
    posicionamento: raw.posicionamento ?? "",
    slogans: Array.isArray(raw.slogans) ? raw.slogans : [],
    roteiro_video: {
      gancho: raw.roteiro_video?.gancho ?? "",
      corpo: raw.roteiro_video?.corpo ?? "",
      cta: raw.roteiro_video?.cta ?? "",
    },
  };
}
