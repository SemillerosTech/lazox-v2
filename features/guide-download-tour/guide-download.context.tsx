"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { GuideDownloadExample } from "./guide-download.steps";

const GuideDownloadController = dynamic(
  () => import("./guide-download.controller").then((module) => module.GuideDownloadController),
  {
    ssr: false,
    loading: () => (
      <p
        role="status"
        className="fixed bottom-4 left-4 z-50 rounded-2xl border border-border bg-background p-4 shadow-lg"
      >
        Preparando la ayuda…
      </p>
    ),
  },
);

const GuideDownloadContext = createContext<{
  start: (example: GuideDownloadExample) => void;
  running: boolean;
} | null>(null);

export function GuideDownloadTourProvider({ children }: { children: ReactNode }) {
  const [example, setExample] = useState<GuideDownloadExample | null>(null);
  const start = useCallback((next: GuideDownloadExample) => {
    if (document.body.classList.contains("driver-active")) return;
    setExample(next);
  }, []);
  const close = useCallback(() => setExample(null), []);
  const value = useMemo(() => ({ start, running: Boolean(example) }), [start, example]);
  return (
    <GuideDownloadContext.Provider value={value}>
      {children}
      {example && <GuideDownloadController example={example} onClose={close} />}
    </GuideDownloadContext.Provider>
  );
}

export function useGuideDownloadTour() {
  const context = useContext(GuideDownloadContext);
  if (!context) throw new Error("La ayuda de descarga necesita su proveedor.");
  return context;
}
