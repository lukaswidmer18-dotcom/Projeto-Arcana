import type { PipelineEvent } from "./events";

export async function* readNdjsonStream<T = PipelineEvent>(
  body: ReadableStream<Uint8Array>
): AsyncGenerator<T> {
  const reader = body.getReader();
  const dec = new TextDecoder();
  let buffer = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += dec.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const t = line.trim();
        if (t) yield JSON.parse(t) as T;
      }
    }
    if (buffer.trim()) yield JSON.parse(buffer.trim()) as T;
  } finally {
    reader.releaseLock();
  }
}
