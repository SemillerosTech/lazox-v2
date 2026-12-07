"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import type { Book } from "@/lib/types";

interface PracticeModeValue {
  /** Verdadero solo mientras corre el recorrido guiado. */
  isActive: boolean;
  /** Libro de ejemplo que el recorrido entrega al carrito. */
  book: Book | null;
  start: (book: Book) => void;
  stop: () => void;
}

const PracticeModeContext = createContext<PracticeModeValue | null>(null);

/**
 * Modo práctica del recorrido.
 *
 * El catálogo de Shopify mantiene la compra cerrada. Este estado habilita el
 * carrito de demostración únicamente mientras el recorrido guiado está en
 * marcha; al salir, terminar o recargar la página, vuelve a apagarse.
 *
 * El libro se recibe al iniciar para no consultar Shopify durante el build.
 */
export function PracticeModeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ isActive: boolean; book: Book | null }>({
    isActive: false,
    book: null,
  });

  const start = useCallback((book: Book) => setState({ isActive: true, book }), []);
  const stop = useCallback(() => setState({ isActive: false, book: null }), []);

  const value = useMemo<PracticeModeValue>(
    () => ({ isActive: state.isActive, book: state.book, start, stop }),
    [state.isActive, state.book, start, stop],
  );

  return <PracticeModeContext.Provider value={value}>{children}</PracticeModeContext.Provider>;
}

export function usePracticeMode(): PracticeModeValue {
  const context = useContext(PracticeModeContext);
  if (!context) {
    throw new Error("usePracticeMode debe usarse dentro de PracticeModeProvider.");
  }
  return context;
}
