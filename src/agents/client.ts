import Groq from "groq-sdk";
import type { ChatCompletionMessageParam } from "groq-sdk/resources/chat/completions";
import { MODEL, TEMPERATURE } from "@/lib/constants";

let _client: Groq | null = null;

function getClient(): Groq {
  if (!_client) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error("GROQ_API_KEY ausente. Adicione ao .env.local.");
    _client = new Groq({ apiKey });
  }
  return _client;
}

export async function chatJson<T>(messages: ChatCompletionMessageParam[]): Promise<T> {
  const response = await getClient().chat.completions.create({
    model: MODEL,
    messages,
    response_format: { type: "json_object" },
    temperature: TEMPERATURE,
  });
  return JSON.parse(response.choices[0]?.message?.content ?? "") as T;
}
