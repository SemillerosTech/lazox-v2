import "server-only";

import {
  getReadingGuide,
  readingGuideForBook,
  readingGuideForTitle,
  readingGuides,
} from "@/lib/guides/reading-guides";
import type { Guide } from "@/lib/types";
import type { CatalogRepository } from "./types";

/** Fuente editorial explícita, compartida por Shopify y local-draft; no es fallback de red. */
export function withReadingGuides(repository: CatalogRepository): CatalogRepository {
  function enrich(guide: Guide): Guide {
    const packaged = readingGuideForTitle(guide.title);
    return packaged
      ? { ...guide, editions: packaged.editions, editorialNote: packaged.editorialNote }
      : guide;
  }
  return {
    ...repository,
    async listGuides() {
      const existing = await repository.listGuides();
      const matched = new Set(existing.map((guide) => readingGuideForTitle(guide.title)?.slug));
      const existingSlugs = new Set(existing.map((guide) => guide.slug));
      return [
        ...existing.map(enrich),
        ...readingGuides.filter(
          (guide) => !matched.has(guide.slug) && !existingSlugs.has(guide.slug),
        ),
      ].sort((a, b) => a.title.localeCompare(b.title, "es"));
    },
    async getGuide(slug) {
      const packaged = getReadingGuide(slug);
      if (packaged) return packaged;
      const existing = await repository.getGuide(slug);
      return existing ? enrich(existing) : null;
    },
    async getGuideForBook(bookSlug) {
      const book = await repository.getBook(bookSlug);
      if (!book) return null;
      const existing = await repository.getGuideForBook(bookSlug);
      return existing ? enrich(existing) : readingGuideForBook(book);
    },
  };
}
