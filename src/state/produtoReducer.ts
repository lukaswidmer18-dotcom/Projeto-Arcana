import type { ProdutoEvent } from "@/lib/produto-events";
import type { ProdutoState, ProdutoStepView } from "@/lib/produto-types";

export const produtoInitialState: ProdutoState = {
  phase: "idle",
  steps: [],
  feedbacks: [],
  approved: false,
  limitReached: false,
};

function patchLastStep(
  steps: ProdutoStepView[],
  agent: string,
  patch: Partial<ProdutoStepView>
): ProdutoStepView[] {
  const reversedIdx = [...steps].reverse().findIndex((s) => s.agent === agent);
  if (reversedIdx === -1) return steps;
  const idx = steps.length - 1 - reversedIdx;
  return steps.map((s, i) => (i === idx ? { ...s, ...patch } : s));
}

export function produtoReducer(state: ProdutoState, event: ProdutoEvent): ProdutoState {
  switch (event.type) {
    case "produto_start":
      return { ...produtoInitialState, phase: "running" };

    case "produto_step_start": {
      const step: ProdutoStepView = {
        id: `${event.agent}-${event.iteration}`,
        agent: event.agent,
        iteration: event.iteration,
        status: "running",
        label: event.label,
      };
      return { ...state, steps: [...state.steps, step] };
    }

    case "pesquisador_done":
      return {
        ...state,
        pesquisa: event.data,
        steps: patchLastStep(state.steps, "pesquisador", { status: "ok" }),
      };

    case "estrategista_produto_done":
      return {
        ...state,
        estrategia: event.data,
        steps: patchLastStep(state.steps, "estrategista_produto", { status: "ok" }),
      };

    case "naming_done":
      return {
        ...state,
        naming: event.data,
        steps: patchLastStep(state.steps, "naming", { status: "ok" }),
      };

    case "critico_produto_done": {
      const isApproved = event.data.status === "APPROVED";
      return {
        ...state,
        steps: patchLastStep(state.steps, "critico_produto", {
          status: isApproved ? "ok" : "fail",
          tag: isApproved ? "APROVADO" : "REJEITADO",
        }),
      };
    }

    case "naming_rejected":
      return {
        ...state,
        feedbacks: [
          ...state.feedbacks,
          { iteration: event.iteration, text: event.feedback },
        ],
      };

    case "pitch_final_done":
      return {
        ...state,
        pitch: event.data,
        steps: patchLastStep(state.steps, "pitch_final", { status: "ok" }),
      };

    case "produto_step_error":
      return {
        ...state,
        steps: patchLastStep(state.steps, event.agent, {
          status: "fail",
          detail: event.message,
        }),
        phase: "error",
        error: event.message,
      };

    case "produto_done":
      return {
        ...state,
        phase: "done",
        approved: event.approved,
        limitReached: event.limitReached,
      };

    case "produto_error":
      return { ...state, phase: "error", error: event.message };

    default:
      return state;
  }
}
