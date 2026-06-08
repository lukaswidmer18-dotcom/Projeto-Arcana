import type { ChatCompletionMessageParam } from "groq-sdk/resources/chat/completions";
import type { AnalistaResult, EstrategistaResult, CopywriterResult } from "@/lib/types";

export function analistaMessages(briefing: string): ChatCompletionMessageParam[] {
  return [
    {
      role: "system",
      content:
        "Você é um especialista em análise de mercado. " +
        "Responda SEMPRE em JSON válido com as chaves: " +
        "'publico_alvo' (string), " +
        "'tres_maiores_dores' (lista de 3 strings), " +
        "'proposta_valor_sugerida' (string).",
    },
    {
      role: "user",
      content: `Analise o seguinte briefing de negócio e retorne seu JSON:\n\n${briefing}`,
    },
  ];
}

export function copywriterMessages(
  briefing: string,
  dadosMercado: AnalistaResult,
  estrategia: EstrategistaResult,
  feedbackCritico: string = ""
): ChatCompletionMessageParam[] {
  const feedbackBlock = feedbackCritico
    ? `\n\n⚠️ FEEDBACK DO CRÍTICO — corrija TODOS os pontos abaixo:\n${feedbackCritico}`
    : "";

  return [
    {
      role: "system",
      content:
        "Você é um copywriter sênior especializado em marketing digital. " +
        "Responda SEMPRE em JSON válido com as chaves: " +
        "'posicionamento' (string), " +
        "'slogans' (lista de exatamente 3 strings), " +
        "'roteiro_video' (objeto com 'gancho', 'corpo', 'cta').",
    },
    {
      role: "user",
      content:
        `Briefing do cliente:\n${briefing}\n\n` +
        `Dados de mercado analisados:\n${JSON.stringify(dadosMercado, null, 2)}\n\n` +
        `Estratégia de conteúdo:\n${JSON.stringify(estrategia, null, 2)}` +
        `${feedbackBlock}\n\n` +
        "Crie o copy e retorne seu JSON.",
    },
  ];
}

export function estrategistaMessages(
  briefing: string,
  dadosMercado: AnalistaResult
): ChatCompletionMessageParam[] {
  return [
    {
      role: "system",
      content:
        "Você é um estrategista de marketing digital sênior. " +
        "Com base no briefing e na análise de mercado, defina a estratégia de conteúdo. " +
        "Responda SEMPRE em JSON válido com as chaves: " +
        "'tom_de_voz' (string descritiva do tom e personalidade da marca), " +
        "'canais_prioritarios' (lista de exatamente 3 strings com os canais mais relevantes), " +
        "'angulos_campanha' (lista de exatamente 3 strings com ângulos de campanha distintos), " +
        "'mensagem_central' (string com a mensagem-chave da campanha).",
    },
    {
      role: "user",
      content:
        `Briefing:\n${briefing}\n\n` +
        `Análise de mercado:\n${JSON.stringify(dadosMercado, null, 2)}\n\n` +
        "Defina a estratégia de conteúdo e retorne seu JSON.",
    },
  ];
}

export function socialMediaMessages(
  briefing: string,
  dadosMercado: AnalistaResult,
  estrategia: EstrategistaResult,
  copy: CopywriterResult
): ChatCompletionMessageParam[] {
  return [
    {
      role: "system",
      content:
        "Você é um especialista em social media marketing. " +
        "Com base no briefing, análise de mercado, estratégia e copy aprovado, " +
        "crie posts adaptados para cada plataforma. " +
        "Responda SEMPRE em JSON válido com as chaves: " +
        "'instagram' (objeto com 'caption' string e 'hashtags' lista de exatamente 5 strings sem o símbolo #), " +
        "'linkedin' (string com post completo em tom profissional), " +
        "'tiktok' (objeto com 'gancho' string para os primeiros 3 segundos e 'roteiro' string com script completo).",
    },
    {
      role: "user",
      content:
        `Briefing:\n${briefing}\n\n` +
        `Análise de mercado:\n${JSON.stringify(dadosMercado, null, 2)}\n\n` +
        `Estratégia:\n${JSON.stringify(estrategia, null, 2)}\n\n` +
        `Copy aprovado:\n${JSON.stringify(copy, null, 2)}\n\n` +
        "Crie os posts para cada plataforma e retorne seu JSON.",
    },
  ];
}

export function criticoMessages(
  briefing: string,
  copiaGerada: CopywriterResult
): ChatCompletionMessageParam[] {
  return [
    {
      role: "system",
      content:
        "Você é um crítico rigoroso de qualidade em marketing. " +
        "Avalie se a cópia é fiel ao briefing, aborda as dores do público " +
        "e possui clareza persuasiva. " +
        "Responda SEMPRE em JSON válido com as chaves: " +
        "'status' (string: 'APPROVED' ou 'REJECTED'), " +
        "'feedback_ajuste' (string vazia se aprovado, " +
        "ou justificativa detalhada se rejeitado).",
    },
    {
      role: "user",
      content:
        `Briefing original:\n${briefing}\n\n` +
        `Cópia gerada pelo copywriter:\n` +
        `${JSON.stringify(copiaGerada, null, 2)}\n\n` +
        "Avalie e retorne seu JSON.",
    },
  ];
}
