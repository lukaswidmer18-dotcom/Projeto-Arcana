import type {
  ProdutoAgentId,
  PesquisadorResult,
  EstrategistaProdutoResult,
  NamingResult,
  CriticoProdutoResult,
  PitchResult,
} from "./produto-types";

export type ProdutoEvent =
  | { type: "produto_start"; model: string; maxIterations: number }
  | { type: "produto_step_start"; agent: ProdutoAgentId; iteration: number; label: string }
  | { type: "pesquisador_done"; data: PesquisadorResult }
  | { type: "estrategista_produto_done"; data: EstrategistaProdutoResult }
  | { type: "naming_done"; iteration: number; data: NamingResult }
  | { type: "critico_produto_done"; iteration: number; data: CriticoProdutoResult }
  | { type: "naming_rejected"; iteration: number; feedback: string }
  | { type: "pitch_final_done"; data: PitchResult }
  | { type: "produto_step_error"; agent: ProdutoAgentId; message: string }
  | { type: "produto_done"; approved: boolean; limitReached: boolean }
  | { type: "produto_error"; message: string };
