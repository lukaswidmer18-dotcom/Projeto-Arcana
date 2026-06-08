"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { produtoReducer, produtoInitialState } from "@/state/produtoReducer";
import { readNdjsonStream } from "@/lib/stream";
import type { ProdutoState } from "@/lib/produto-types";
import type { ProdutoEvent } from "@/lib/produto-events";

const STORAGE_KEY = "arcana:produto:last-result";

function loadStoredState(): ProdutoState {
  if (typeof window === "undefined") return produtoInitialState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return produtoInitialState;
    const parsed = JSON.parse(raw) as ProdutoState;
    return parsed.phase === "done" ? parsed : produtoInitialState;
  } catch {
    return produtoInitialState;
  }
}

export function useProduto() {
  const [state, setState] = useState<ProdutoState>(produtoInitialState);
  const [loading, setLoading] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const stored = loadStoredState();
    if (stored.phase === "done") setState(stored);
  }, []);

  const dispatch = useCallback((event: ProdutoEvent) => {
    setState((prev) => produtoReducer(prev, event));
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
        const res = await fetch("/api/produto", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ briefing }),
          signal: ctrl.signal,
        });

        if (!res.ok || !res.body) {
          dispatch({ type: "produto_error", message: `HTTP ${res.status}` });
          return;
        }

        for await (const event of readNdjsonStream<ProdutoEvent>(res.body)) {
          dispatch(event);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        dispatch({ type: "produto_error", message: String(err) });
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
    setState(produtoInitialState);
    setLoading(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch { /* ignore */ }
  }, []);

  return { state, loading, start, reset };
}
