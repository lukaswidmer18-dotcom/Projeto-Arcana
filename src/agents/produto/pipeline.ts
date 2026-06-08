import type { ProdutoEvent } from "@/lib/produto-events";
import type { PesquisadorResult, EstrategistaProdutoResult, NamingResult } from "@/lib/produto-types";
import { MODEL, MAX_TENTATIVAS } from "@/lib/constants";
import { runPesquisador } from "./pesquisador";
import { runEstrategistaProduto } from "./estrategista";
import { runNaming } from "./naming";
import { runCriticoProduto } from "./critico";
import { runPitchFinal } from "./pitch";

export async function* runProdutoPipeline(briefing: string): AsyncGenerator<ProdutoEvent> {
  yield { type: "produto_start", model: MODEL, maxIterations: MAX_TENTATIVAS };

  yield { type: "produto_step_start", agent: "pesquisador", iteration: 0, label: "Pesquisando o mercado..." };

  let pesquisa: PesquisadorResult;
  try {
    pesquisa = await runPesquisador(briefing);
  } catch (err) {
    yield { type: "produto_step_error", agent: "pesquisador", message: String(err) };
    yield { type: "produto_error", message: String(err) };
    return;
  }
  yield { type: "pesquisador_done", data: pesquisa };

  yield { type: "produto_step_start", agent: "estrategista_produto", iteration: 0, label: "Definindo posicionamento..." };

  let estrategia: EstrategistaProdutoResult;
  try {
    estrategia = await runEstrategistaProduto(briefing, pesquisa);
  } catch (err) {
    yield { type: "produto_step_error", agent: "estrategista_produto", message: String(err) };
    yield { type: "produto_error", message: String(err) };
    return;
  }
  yield { type: "estrategista_produto_done", data: estrategia };

  let feedbackCritico = "";
  let naming: NamingResult | undefined;
  let approved = false;

  for (let i = 1; i <= MAX_TENTATIVAS; i++) {
    const namingLabel = i === 1 ? "Criando nomes e taglines..." : `Revisando nomes (tentativa ${i})...`;

    yield { type: "produto_step_start", agent: "naming", iteration: i, label: namingLabel };
    try {
      naming = await runNaming(briefing, pesquisa, estrategia, feedbackCritico);
    } catch (err) {
      yield { type: "produto_step_error", agent: "naming", message: String(err) };
      yield { type: "produto_error", message: String(err) };
      return;
    }
    yield { type: "naming_done", iteration: i, data: naming };

    yield { type: "produto_step_start", agent: "critico_produto", iteration: i, label: "Avaliando naming..." };
    let critico;
    try {
      critico = await runCriticoProduto(briefing, naming, estrategia);
    } catch (err) {
      yield { type: "produto_step_error", agent: "critico_produto", message: String(err) };
      yield { type: "produto_error", message: String(err) };
      return;
    }
    yield { type: "critico_produto_done", iteration: i, data: critico };

    if (critico.status === "APPROVED") {
      approved = true;
      break;
    }

    feedbackCritico = critico.feedback;
    yield { type: "naming_rejected", iteration: i, feedback: feedbackCritico };
  }

  if (naming) {
    yield { type: "produto_step_start", agent: "pitch_final", iteration: 0, label: "Criando pitch final..." };
    try {
      const pitch = await runPitchFinal(briefing, pesquisa, estrategia, naming);
      yield { type: "pitch_final_done", data: pitch };
    } catch (err) {
      yield { type: "produto_step_error", agent: "pitch_final", message: String(err) };
    }
  }

  yield { type: "produto_done", approved, limitReached: !approved };
}
