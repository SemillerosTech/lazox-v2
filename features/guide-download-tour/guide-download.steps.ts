export interface GuideDownloadExample {
  slug: string;
  hasEditions: boolean;
}

export interface GuideDownloadStep {
  route: string;
  target: string;
  title: string;
  description: string;
}

export function buildGuideDownloadSteps(example: GuideDownloadExample): GuideDownloadStep[] {
  const guidePath = `/guias/${encodeURIComponent(example.slug)}`;
  const steps: GuideDownloadStep[] = [
    {
      route: "/guias",
      target: '[data-guide-download-tour="first-guide"]',
      title: "Elija una guía",
      description:
        "Usaremos la primera guía de la lista como ejemplo. Abra su tarjeta para consultar las opciones disponibles. Pulse «Siguiente» y le acompañamos.",
    },
  ];
  if (example.hasEditions) {
    steps.push({
      route: guidePath,
      target: '[data-guide-download-tour="versions"]',
      title: "Elija la versión",
      description:
        "La resumida está pensada para conversar en familia; la completa incluye las secciones para docentes y mediadores. En este ejemplo abriremos la resumida.",
    });
  }
  steps.push(
    {
      route: example.hasEditions ? `${guidePath}/resumida` : guidePath,
      target: '[data-guide-download-tour="open-download"]',
      title: "Prepare la descarga",
      description:
        "Después de leer, use este botón para abrir la versión que puede imprimir o guardar como PDF. También encontrará la opción de descargar el texto en Markdown.",
    },
    {
      route: example.hasEditions ? `${guidePath}/resumida/descargar` : `${guidePath}/descargar`,
      target: '[data-guide-download-tour="print"]',
      title: "Guarde la guía como PDF",
      description:
        "Pulse «Imprimir o guardar PDF» para abrir la ventana de impresión. En Destino o Impresora, elija «Guardar como PDF» y confirme dónde guardarlo. También puede elegir una impresora. Si prefiere hacerlo después, cierre esta ayuda con «Salir».",
    },
  );
  return steps;
}
