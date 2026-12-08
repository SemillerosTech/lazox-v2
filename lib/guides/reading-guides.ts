import "server-only";

import type { Book, Guide } from "@/lib/types";
import { readingGuideSources } from "./content.generated";

export const GUIDE_VERSIONS = ["resumida", "completa"] as const;
export type GuideVersion = (typeof GUIDE_VERSIONS)[number];
export const isGuideVersion = (value: string): value is GuideVersion =>
  value === "resumida" || value === "completa";

const EDITORIAL_NOTES: Record<string, string> = {
  humo: "Falta confirmar el ingreso al acervo y la publicación de la versión para familias. La lectura requiere acompañamiento.",
  "y-oyes-como-llora-el-viento":
    "Falta confirmar el ingreso al acervo y el alcance de la versión para familias. La lectura requiere acompañamiento.",
  "manual-del-terror":
    "La ficha se preparó con una lectura parcial. Falta leer el libro completo y confirmar su ingreso al acervo.",
  "todas-las-cosas-perdidas":
    "La ficha se preparó con cuatro páginas escaneadas y reseñas. Falta revisar el libro completo.",
  inseparables:
    "Ambas versiones se prepararon con el contenido existente. La completa todavía no incluye las secciones académicas de las nuevas fichas.",
};

export const readingGuides: Guide[] = readingGuideSources.map((source) => ({
  slug: source.slug,
  bookSlug: "",
  title: source.title,
  author: "",
  ageSuggestion: "",
  synopsis: "",
  conversationQuestion: "",
  sections: [],
  editions: source.editions,
  editorialNote: EDITORIAL_NOTES[source.slug],
  license: {
    attribution: "Guía de Semilleros de Sentido A.C., usada por Lazox bajo licencia.",
    status: "pending",
  },
}));

export const getReadingGuide = (slug: string) =>
  readingGuides.find((guide) => guide.slug === slug) ?? null;

function titleKey(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

/** Coincidencia por título íntegro; no inventa productos ni modifica handles de Shopify. */
export function readingGuideForBook(book: Book): Guide | null {
  const match = readingGuideForTitle(book.title);
  return match ? { ...match, bookSlug: book.slug, author: book.author } : null;
}

export function readingGuideForTitle(title: string): Guide | null {
  const matches = readingGuides.filter((guide) => titleKey(guide.title) === titleKey(title));
  return matches.length === 1 ? matches[0] : null;
}
