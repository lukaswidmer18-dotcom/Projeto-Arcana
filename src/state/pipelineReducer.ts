import type { PipelineEvent } from "@/lib/events";
import type { PipelineState, StepView } from "@/lib/types";

export const initialState: PipelineState = {
  phase: "idle",
  steps: [],
  feedbacks: [],
  approved: false,
  limitReached: false,
};

export function pipelineReducer(state: PipelineState, event: PipelineEvent): PipelineState {
  switch (event.type) {
    case "pipeline_start":
      return { ...initialState, phase: "running" };

    case "step_start": {
      const step: StepView = {
        id: `${event.agent}-${event.iteration}`,
        agent: event.agent,
        iteration: event.iteration,
        status: "running",
        label: event.label,
      };
      return { ...state, steps: [...state.steps, step] };
    }

    case "analista_done":
      return {
        ...state,
        market: event.data,
        steps: patchLastStep(state.steps, "analista", { status: "ok" }),
      };

    case "estrategista_done":
      return {
        ...state,
        estrategia: event.data,
        steps: patchLastStep(state.steps, "estrategista", { status: "ok" }),
      };

    case "copywriter_done":
      return {
        ...state,
        copy: event.data,
        steps: patchLastStep(state.steps, "copywriter", { status: "ok" }),
      };

    case "critico_done": {
      const isApproved = event.data.status === "APPROVED";
      return {
        ...state,
        steps: patchLastStep(state.steps, "critico", {
          status: isApproved ? "ok" : "fail",
          tag: isApproved ? "APROVADO" : "REJEITADO",
        }),
      };
    }

    case "iteration_rejected":
      return {
        ...state,
        feedbacks: [
          ...state.feedbacks,
          { iteration: event.iteration, text: event.feedback },
        ],
      };

    case "social_media_done":
      return {
        ...state,
        social: event.data,
        steps: patchLastStep(state.steps, "social_media", { status: "ok" }),
      };

    case "step_error":
      return {
        ...state,
        steps: patchLastStep(state.steps, event.agent, {
          status: "fail",
          detail: event.message,
        }),
        phase: "error",
        error: event.message,
      };

    case "pipeline_done":
      return {
        ...state,
        phase: "done",
        approved: event.approved,
        limitReached: event.limitReached,
      };

    case "pipeline_error":
      return { ...state, phase: "error", error: event.message };

    default:
      return state;
  }
}

function patchLastStep(
  steps: StepView[],
  agent: string,
  patch: Partial<StepView>
): StepView[] {
  const reversedIdx = [...steps].reverse().findIndex((s) => s.agent === agent);
  if (reversedIdx === -1) return steps;
  const idx = steps.length - 1 - reversedIdx;
  return steps.map((s, i) => (i === idx ? { ...s, ...patch } : s));
}
