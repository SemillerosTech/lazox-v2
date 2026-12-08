"use client";

import { driver, type Driver } from "driver.js";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { buttonClasses } from "@/lib/styles";
import { waitForElement } from "@/features/demo-tour/demo-tour.navigation";
import { buildGuideDownloadSteps, type GuideDownloadExample } from "./guide-download.steps";

import "driver.js/dist/driver.css";
import "@/features/demo-tour/demo-tour.css";
import "./guide-download.css";

export function GuideDownloadController({
  example,
  onClose,
}: {
  example: GuideDownloadExample;
  onClose: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const steps = useMemo(() => buildGuideDownloadSteps(example), [example]);
  const [index, setIndex] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState(false);
  const driverRef = useRef<Driver | null>(null);
  const expectedRouteRef = useRef<string | null>(null);
  const closedRef = useRef(false);

  const destroy = useCallback(() => {
    const current = driverRef.current;
    driverRef.current = null;
    current?.destroy();
  }, []);

  const close = useCallback(() => {
    if (closedRef.current) return;
    closedRef.current = true;
    destroy();
    onClose();
  }, [destroy, onClose]);

  const goTo = useCallback(
    (next: number) => {
      if (!steps[next]) return;
      destroy();
      setError(false);
      expectedRouteRef.current = steps[next].route;
      setIndex(next);
      if (pathname !== steps[next].route) router.push(steps[next].route);
    },
    [destroy, pathname, router, steps],
  );

  useEffect(() => {
    const step = steps[index];
    if (error) return;
    if (pathname !== step.route) {
      if (expectedRouteRef.current !== step.route) {
        close();
        return;
      }
      const timer = window.setTimeout(() => {
        expectedRouteRef.current = null;
        setError(true);
      }, 10000);
      return () => window.clearTimeout(timer);
    }
    expectedRouteRef.current = null;
    const abort = new AbortController();
    let cancelled = false;
    void waitForElement(step.target, { timeout: 6000, signal: abort.signal }).then((element) => {
      if (cancelled || closedRef.current) return;
      if (!element) {
        setError(true);
        return;
      }
      const last = index === steps.length - 1;
      const finish = () => {
        // El diálogo nativo solo se abre por este clic explícito del usuario.
        close();
        window.print();
      };
      const instance = driver({
        steps: [
          {
            element,
            popover: {
              title: step.title,
              description: step.description,
              side: "bottom",
              align: "start",
            },
          },
        ],
        animate: false,
        overlayColor: "#1f1f1f",
        overlayOpacity: 0.64,
        overlayClickBehavior: "none",
        disableActiveInteraction: true,
        allowClose: true,
        allowKeyboardControl: true,
        stagePadding: 8,
        stageRadius: 18,
        popoverClass: "lazox-demo-tour lazox-guide-download-tour",
        showButtons: ["previous", "next"],
        showProgress: true,
        progressText: `${index + 1} de ${steps.length}`,
        prevBtnText: "Anterior",
        nextBtnText: "Siguiente",
        doneBtnText: last ? "Imprimir o guardar PDF" : "Siguiente",
        onNextClick: () => (last ? finish() : goTo(index + 1)),
        onDoneClick: () => (last ? finish() : goTo(index + 1)),
        onPrevClick: () => {
          if (index > 0) goTo(index - 1);
        },
        onCloseClick: close,
        onDestroyed: (_element, _step, options) => {
          if (
            options.reason === "escape" ||
            options.reason === "close" ||
            options.reason === "overlay"
          )
            close();
        },
        onPopoverRender: (popover) => {
          const previous = popover.previousButton;
          previous.disabled = index === 0;
          previous.classList.toggle("driver-popover-btn-disabled", index === 0);
          const exit = document.createElement("button");
          exit.type = "button";
          exit.className = "lazox-demo-tour__exit";
          exit.textContent = "Salir";
          exit.addEventListener("click", close);
          popover.footer.prepend(exit);
          popover.wrapper.setAttribute("aria-label", "Ayuda para descargar una guía");
        },
      });
      driverRef.current = instance;
      instance.drive();
    });
    return () => {
      cancelled = true;
      abort.abort();
      destroy();
    };
  }, [attempt, close, destroy, error, goTo, index, pathname, steps]);

  if (!error) return null;
  return (
    <div
      role="alert"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-md rounded-3xl border border-border bg-background p-5 text-brand-ink shadow-xl"
    >
      <p className="font-bold">No pudimos abrir este paso de la ayuda.</p>
      <p className="mt-2 text-sm">
        Puede reintentarlo o cerrar la ayuda y descargar la guía con los botones de la página.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          className={buttonClasses("outline")}
          onClick={() => {
            setError(false);
            expectedRouteRef.current = steps[index].route;
            setAttempt((value) => value + 1);
            if (pathname !== steps[index].route) router.push(steps[index].route);
          }}
        >
          Reintentar
        </button>
        <button type="button" className={buttonClasses("outline")} onClick={close}>
          Cerrar ayuda
        </button>
      </div>
    </div>
  );
}
