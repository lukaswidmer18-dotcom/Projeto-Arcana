import { type NextRequest } from "next/server";
import { runProdutoPipeline } from "@/agents/produto/pipeline";
import type { ProdutoEvent } from "@/lib/produto-events";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    /* empty body — handled below */
  }

  const briefing = typeof body?.briefing === "string" ? body.briefing.trim() : "";

  if (!briefing) {
    return Response.json({ error: "Briefing não pode estar vazio." }, { status: 400 });
  }
  if (briefing.length > 6000) {
    return Response.json({ error: "Briefing excede 6000 caracteres." }, { status: 400 });
  }

  const enc = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const send = (e: ProdutoEvent) =>
        controller.enqueue(enc.encode(JSON.stringify(e) + "\n"));
      try {
        for await (const event of runProdutoPipeline(briefing)) {
          send(event);
        }
      } catch (err) {
        send({ type: "produto_error", message: String(err) });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
