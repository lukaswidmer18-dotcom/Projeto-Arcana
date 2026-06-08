import type { AnalistaResult, CopywriterResult, SocialPostsResult } from "@/lib/types";

export function buildMarkdown(
  market: AnalistaResult,
  copy: CopywriterResult,
  social?: SocialPostsResult
): string {
  const lines: string[] = [];

  lines.push("# Análise Arcana\n");

  lines.push("## Mercado\n");

  lines.push("### Público-alvo\n");
  lines.push(market.publico_alvo);
  lines.push("");

  lines.push("### 3 Maiores Dores\n");
  market.tres_maiores_dores.forEach((dor, i) => {
    lines.push(`${i + 1}. ${dor}`);
  });
  lines.push("");

  lines.push("### Proposta de Valor\n");
  lines.push(market.proposta_valor_sugerida);
  lines.push("");

  lines.push("## Copy\n");

  lines.push("### Posicionamento\n");
  lines.push(copy.posicionamento);
  lines.push("");

  lines.push("### Slogans\n");
  copy.slogans.forEach((slogan, i) => {
    lines.push(`${i + 1}. "${slogan}"`);
  });
  lines.push("");

  lines.push("## Roteiro de Vídeo\n");

  lines.push("### Gancho\n");
  lines.push(copy.roteiro_video.gancho);
  lines.push("");

  lines.push("### Corpo\n");
  lines.push(copy.roteiro_video.corpo);
  lines.push("");

  lines.push("### CTA\n");
  lines.push(copy.roteiro_video.cta);
  lines.push("");

  if (social) {
    lines.push("## Social Media\n");

    lines.push("### Instagram\n");
    lines.push("**Caption**\n");
    lines.push(social.instagram.caption);
    lines.push("");
    if (social.instagram.hashtags.length > 0) {
      lines.push("**Hashtags**\n");
      lines.push(social.instagram.hashtags.map((t) => `#${t}`).join(" "));
      lines.push("");
    }

    lines.push("### LinkedIn\n");
    lines.push(social.linkedin);
    lines.push("");

    lines.push("### TikTok\n");
    lines.push("**Gancho (3 seg)**\n");
    lines.push(social.tiktok.gancho);
    lines.push("");
    lines.push("**Roteiro**\n");
    lines.push(social.tiktok.roteiro);
    lines.push("");
  }

  return lines.join("\n");
}

export function downloadMarkdown(
  market: AnalistaResult,
  copy: CopywriterResult,
  social?: SocialPostsResult
): void {
  const md = buildMarkdown(market, copy, social);
  const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "arcana-resultado.md";
  a.click();
  URL.revokeObjectURL(url);
}
