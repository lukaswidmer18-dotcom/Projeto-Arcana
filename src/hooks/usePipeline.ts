"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { pipelineReducer, initialState } from "@/state/pipelineReducer";
import { readNdjsonStream } from "@/lib/stream";
import type { PipelineState } from "@/lib/types";
import type { PipelineEvent } from "@/lib/events";

const STORAGE_KEY = "arcana:last-result";

function loadStoredState(): PipelineState {
  if (typeof window === "undefined") return initialState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const parsed = JSON.parse(raw) as PipelineState;
    return parsed.phase === "done" ? parsed : initialState;
  } catch {
    return initialState;
  }
}

export function usePipeline() {
  const [state, setState] = useState<PipelineState>(initialState);
  const [loading, setLoading] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const stored = loadStoredState();
    if (stored.phase === "done") setState(stored);
  }, []);

  const dispatch = useCallback((event: PipelineEvent) => {
    setState((prev) => pipelineReducer(prev, event));
  }, []);

  useEffect(() => {
    if (state.phase === "done") {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch { /* quota exceeded */ }
    }
  }, [state]);

  const start = useCallback(
    async (briefing: string) => {
      if (abortRef.current) abortRef.current.abort();
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      setLoading(true);

      try {
        const res = await fetch("/api/pipeline", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ briefing }),
          signal: ctrl.signal,
        });

        if (!res.ok || !res.body) {
          dispatch({ type: "pipeline_error", message: `HTTP ${res.status}` });
          return;
        }

        for await (const event of readNdjsonStream(res.body)) {
          dispatch(event);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        dispatch({ type: "pipeline_error", message: String(err) });
      } finally {
        setLoading(false);
      }
    },
    [dispatch]
  );

  const reset = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setState(initialState);
    setLoading(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch { /* ignore */ }
  }, []);

  return { state, loading, start, reset };
}
