export interface AnalistaResult {
  publico_alvo: string;
  tres_maiores_dores: string[];
  proposta_valor_sugerida: string;
}

export interface EstrategistaResult {
  tom_de_voz: string;
  canais_prioritarios: string[];
  angulos_campanha: string[];
  mensagem_central: string;
}

export interface RoteiroVideo {
  gancho: string;
  corpo: string;
  cta: string;
}

export interface CopywriterResult {
  posicionamento: string;
  slogans: string[];
  roteiro_video: RoteiroVideo;
}

export type CriticoStatus = "APPROVED" | "REJECTED";

export interface CriticoResult {
  status: CriticoStatus;
  feedback_ajuste: string;
}

export interface InstagramPost {
  caption: string;
  hashtags: string[];
}

export interface TikTokPost {
  gancho: string;
  roteiro: string;
}

export interface SocialPostsResult {
  instagram: InstagramPost;
  linkedin: string;
  tiktok: TikTokPost;
}

export type AgentId = "analista" | "estrategista" | "copywriter" | "critico" | "social_media";

export type StepStatus = "running" | "ok" | "fail";

export interface StepView {
  id: string;
  agent: string;
  iteration: number;
  status: StepStatus;
  label: string;
  detail?: string;
  tag?: string;
}

export interface FeedbackView {
  iteration: number;
  text: string;
}

export type PipelinePhase = "idle" | "running" | "done" | "error";

export interface PipelineState {
  phase: PipelinePhase;
  steps: StepView[];
  feedbacks: FeedbackView[];
  market?: AnalistaResult;
  estrategia?: EstrategistaResult;
  copy?: CopywriterResult;
  social?: SocialPostsResult;
  approved: boolean;
  limitReached: boolean;
  error?: string;
}
