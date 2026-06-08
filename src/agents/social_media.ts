import type { AnalistaResult, EstrategistaResult, CopywriterResult, SocialPostsResult } from "@/lib/types";
import { chatJson } from "./client";
import { socialMediaMessages } from "./prompts";

export async function runSocialMedia(
  briefing: string,
  dadosMercado: AnalistaResult,
  estrategia: EstrategistaResult,
  copy: CopywriterResult
): Promise<SocialPostsResult> {
  type RawSocial = {
    instagram?: { caption?: string; hashtags?: unknown };
    linkedin?: string;
    tiktok?: { gancho?: string; roteiro?: string };
  };
  const raw = await chatJson<RawSocial>(
    socialMediaMessages(briefing, dadosMercado, estrategia, copy)
  );
  return {
    instagram: {
      caption: raw.instagram?.caption ?? "",
      hashtags: Array.isArray(raw.instagram?.hashtags) ? (raw.instagram.hashtags as string[]) : [],
    },
    linkedin: raw.linkedin ?? "",
    tiktok: {
      gancho: raw.tiktok?.gancho ?? "",
      roteiro: raw.tiktok?.roteiro ?? "",
    },
  };
}
