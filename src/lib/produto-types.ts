export interface PesquisadorResult {
  mercado_overview: string;
  concorrentes: string[];
  publico_alvo: string;
  dores_principais: string[];
  oportunidade: string;
}

export interface EstrategistaProdutoResult {
  posicionamento: string;
  proposta_valor: string;
  diferencial: string;
  categoria_mercado: string;
}

export interface NomeOpcao {
  nome: string;
  rationale: string;
}

export interface NamingResult {
  nomes: NomeOpcao[];
  taglines: string[];
}

export interface CriticoProdutoResult {
  status: "APPROVED" | "REJECTED";
  feedback: string;
}

export interface PitchResult {
  nome_escolhido: string;
  tagline: string;
  pitch_3_linhas: string;
  elevator_pitch: string;
}

export type ProdutoAgentId =
  | "pesquisador"
  | "estrategista_produto"
  | "naming"
  | "critico_produto"
  | "pitch_final";

export type ProdutoPhase = "idle" | "running" | "done" | "error";

export interface ProdutoStepView {
  id: string;
  agent: ProdutoAgentId;
  iteration: number;
  status: "running" | "ok" | "fail";
  label: string;
  detail?: string;
  tag?: string;
}

export interface ProdutoFeedbackView {
  iteration: number;
  text: string;
}

export interface ProdutoState {
  phase: ProdutoPhase;
  steps: ProdutoStepView[];
  feedbacks: ProdutoFeedbackView[];
  pesquisa?: PesquisadorResult;
  estrategia?: EstrategistaProdutoResult;
  naming?: NamingResult;
  pitch?: PitchResult;
  approved: boolean;
  limitReached: boolean;
  error?: string;
}
