import type { AgentId, AnalistaResult, EstrategistaResult, CopywriterResult, CriticoResult, SocialPostsResult } from "./types";

export type PipelineEvent =
  | { type: "pipeline_start"; model: string; maxIterations: number }
  | { type: "step_start"; agent: AgentId; iteration: number; label: string }
  | { type: "analista_done"; data: AnalistaResult }
  | { type: "estrategista_done"; data: EstrategistaResult }
  | { type: "copywriter_done"; iteration: number; data: CopywriterResult }
  | { type: "critico_done"; iteration: number; data: CriticoResult }
  | { type: "iteration_rejected"; iteration: number; feedback: string }
  | { type: "social_media_done"; data: SocialPostsResult }
  | { type: "step_error"; agent: AgentId; message: string }
  | { type: "pipeline_done"; approved: boolean; limitReached: boolean }
  | { type: "pipeline_error"; message: string };
