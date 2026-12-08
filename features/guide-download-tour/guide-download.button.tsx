"use client";

import { CircleHelp } from "lucide-react";
import { buttonClasses } from "@/lib/styles";
import { useGuideDownloadTour } from "./guide-download.context";
import type { GuideDownloadExample } from "./guide-download.steps";

export function GuideDownloadTourButton({ example }: { example: GuideDownloadExample }) {
  const { start, running } = useGuideDownloadTour();
  return (
    <button
      type="button"
      onClick={() => start(example)}
      disabled={running}
      className={buttonClasses("primary", "mt-5")}
    >
      <CircleHelp className="h-4 w-4 shrink-0" aria-hidden="true" />
      ¿Cómo descargar la guía?
    </button>
  );
}
