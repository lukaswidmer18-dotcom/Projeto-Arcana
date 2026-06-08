import type { PipelineEvent } from "@/lib/events";
import type { AnalistaResult, EstrategistaResult, CopywriterResult } from "@/lib/types";
import { MODEL, MAX_TENTATIVAS } from "@/lib/constants";
import { runAnalista } from "./analista";
import { runEstratategista } from "./estrategista";
import { runCopywriter } from "./copywriter";
import { runCritico } from "./critico";
import { runSocialMedia } from "./social_media";

export async function* runPipeline(briefing: string): AsyncGenerator<PipelineEvent> {
  yield { type: "pipeline_start", model: MODEL, maxIterations: MAX_TENTATIVAS };

  yield { type: "step_start", agent: "analista", iteration: 0, label: "Analisando mercado..." };

  let market: AnalistaResult;
  try {
    market = await runAnalista(briefing);
  } catch (err) {
    yield { type: "step_error", agent: "analista", message: String(err) };
    yield { type: "pipeline_error", message: String(err) };
    return;
  }
  yield { type: "analista_done", data: market };

  yield { type: "step_start", agent: "estrategista", iteration: 0, label: "Definindo estratégia..." };

  let estrategia: EstrategistaResult;
  try {
    estrategia = await runEstratategista(briefing, market);
  } catch (err) {
    yield { type: "step_error", agent: "estrategista", message: String(err) };
    yield { type: "pipeline_error", message: String(err) };
    return;
  }
  yield { type: "estrategista_done", data: estrategia };

  let feedbackCritico = "";
  let copy: CopywriterResult | undefined;
  let approved = false;

  for (let i = 1; i <= MAX_TENTATIVAS; i++) {
    const copyLabel =
      i === 1 ? "Criando copy..." : `Revisando copy (tentativa ${i})...`;

    yield { type: "step_start", agent: "copywriter", iteration: i, label: copyLabel };
    try {
      copy = await runCopywriter(briefing, market, estrategia, feedbackCritico);
    } catch (err) {
      yield { type: "step_error", agent: "copywriter", message: String(err) };
      yield { type: "pipeline_error", message: String(err) };
      return;
    }
    yield { type: "copywriter_done", iteration: i, data: copy };

    yield { type: "step_start", agent: "critico", iteration: i, label: "Avaliando copy..." };
    let critico;
    try {
      critico = await runCritico(briefing, copy);
    } catch (err) {
      yield { type: "step_error", agent: "critico", message: String(err) };
      yield { type: "pipeline_error", message: String(err) };
      return;
    }
    yield { type: "critico_done", iteration: i, data: critico };

    if (critico.status === "APPROVED") {
      approved = true;
      break;
    }

    feedbackCritico = critico.feedback_ajuste;
    yield { type: "iteration_rejected", iteration: i, feedback: feedbackCritico };
  }

  if (copy) {
    yield { type: "step_start", agent: "social_media", iteration: 0, label: "Criando posts para redes sociais..." };
    try {
      const social = await runSocialMedia(briefing, market, estrategia, copy);
      yield { type: "social_media_done", data: social };
    } catch (err) {
      yield { type: "step_error", agent: "social_media", message: String(err) };
    }
  }

  yield { type: "pipeline_done", approved, limitReached: !approved };
}
