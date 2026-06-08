import type { ChatCompletionMessageParam } from "groq-sdk/resources/chat/completions";
import type { PesquisadorResult, EstrategistaProdutoResult, NamingResult } from "@/lib/produto-types";

export function pesquisadorMessages(briefing: string): ChatCompletionMessageParam[] {
  return [
    {
      role: "system",
      content:
        "Você é um pesquisador de mercado especializado em lançamento de produtos. " +
        "Responda SEMPRE em JSON válido com as chaves: " +
        "'mercado_overview' (string descrevendo o mercado atual), " +
        "'concorrentes' (lista de 3-5 strings com concorrentes diretos), " +
        "'publico_alvo' (string detalhada sobre o público-alvo ideal), " +
        "'dores_principais' (lista de exatamente 3 strings com as maiores dores do público), " +
        "'oportunidade' (string descrevendo a janela de oportunidade no mercado).",
    },
    {
      role: "user",
      content: `Pesquise o mercado para o seguinte produto e retorne seu JSON:\n\n${briefing}`,
    },
  ];
}

export function estrategistaProdutoMessages(
  briefing: string,
  pesquisa: PesquisadorResult
): ChatCompletionMessageParam[] {
  return [
    {
      role: "system",
      content:
        "Você é um estrategista sênior de lançamento de produtos. " +
        "Com base no briefing e na pesquisa de mercado, defina o posicionamento estratégico. " +
        "Responda SEMPRE em JSON válido com as chaves: " +
        "'posicionamento' (string com posicionamento claro e diferenciado), " +
        "'proposta_valor' (string com a proposta de valor principal), " +
        "'diferencial' (string com o principal diferencial competitivo), " +
        "'categoria_mercado' (string com a categoria de mercado que o produto cria ou ocupa).",
    },
    {
      role: "user",
      content:
        `Briefing do produto:\n${briefing}\n\n` +
        `Pesquisa de mercado:\n${JSON.stringify(pesquisa, null, 2)}\n\n` +
        "Defina o posicionamento estratégico e retorne seu JSON.",
    },
  ];
}

export function namingMessages(
  briefing: string,
  pesquisa: PesquisadorResult,
  estrategia: EstrategistaProdutoResult,
  feedbackCritico: string = ""
): ChatCompletionMessageParam[] {
  const feedbackBlock = feedbackCritico
    ? `\n\n⚠️ FEEDBACK DO CRÍTICO — corrija TODOS os pontos abaixo:\n${feedbackCritico}`
    : "";

  return [
    {
      role: "system",
      content:
        "Você é um naming specialist especializado em naming de produtos e marcas. " +
        "Crie nomes memoráveis, únicos e alinhados com o posicionamento. " +
        "Responda SEMPRE em JSON válido com as chaves: " +
        "'nomes' (lista de exatamente 6 objetos, cada um com 'nome' string e 'rationale' string explicando por que esse nome funciona), " +
        "'taglines' (lista de exatamente 3 strings com taglines para o produto).",
    },
    {
      role: "user",
      content:
        `Briefing:\n${briefing}\n\n` +
        `Pesquisa de mercado:\n${JSON.stringify(pesquisa, null, 2)}\n\n` +
        `Estratégia:\n${JSON.stringify(estrategia, null, 2)}` +
        `${feedbackBlock}\n\n` +
        "Crie os nomes e taglines e retorne seu JSON.",
    },
  ];
}

export function criticoProdutoMessages(
  briefing: string,
  naming: NamingResult,
  estrategia: EstrategistaProdutoResult
): ChatCompletionMessageParam[] {
  return [
    {
      role: "system",
      content:
        "Você é um crítico rigoroso especializado em naming e branding de produtos. " +
        "Avalie se os nomes propostos são memoráveis, únicos, alinhados com o posicionamento " +
        "e adequados ao público-alvo. Verifique também se as taglines são impactantes. " +
        "Responda SEMPRE em JSON válido com as chaves: " +
        "'status' (string: 'APPROVED' ou 'REJECTED'), " +
        "'feedback' (string vazia se aprovado, ou justificativa detalhada com pontos específicos a corrigir se rejeitado).",
    },
    {
      role: "user",
      content:
        `Briefing original:\n${briefing}\n\n` +
        `Posicionamento estratégico:\n${JSON.stringify(estrategia, null, 2)}\n\n` +
        `Nomes e taglines gerados:\n${JSON.stringify(naming, null, 2)}\n\n` +
        "Avalie e retorne seu JSON.",
    },
  ];
}

export function pitchFinalMessages(
  briefing: string,
  pesquisa: PesquisadorResult,
  estrategia: EstrategistaProdutoResult,
  naming: NamingResult
): ChatCompletionMessageParam[] {
  return [
    {
      role: "system",
      content:
        "Você é um especialista em pitch de produtos e storytelling de marca. " +
        "Com base em todo o trabalho realizado, crie o pitch final do produto. " +
        "Escolha o melhor nome da lista e construa o pitch completo. " +
        "Responda SEMPRE em JSON válido com as chaves: " +
        "'nome_escolhido' (string com o nome escolhido da lista), " +
        "'tagline' (string com a tagline escolhida ou refinada), " +
        "'pitch_3_linhas' (string com pitch de exatamente 3 frases curtas e impactantes), " +
        "'elevator_pitch' (string com pitch completo de 30 segundos, persuasivo e memorável).",
    },
    {
      role: "user",
      content:
        `Briefing:\n${briefing}\n\n` +
        `Pesquisa de mercado:\n${JSON.stringify(pesquisa, null, 2)}\n\n` +
        `Estratégia:\n${JSON.stringify(estrategia, null, 2)}\n\n` +
        `Nomes e taglines aprovados:\n${JSON.stringify(naming, null, 2)}\n\n` +
        "Escolha o melhor nome e crie o pitch final. Retorne seu JSON.",
    },
  ];
}
