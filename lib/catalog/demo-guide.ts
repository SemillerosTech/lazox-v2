import { localDraftCatalog } from "./local-draft";
import type { CatalogRepository } from "./types";

/** Libro que el recorrido guiado usa como ejemplo. */
export const DEMO_GUIDE_BOOK_SLUG = "inseparables";

/**
 * Bandera pública del recorrido. También se lee en servidor.
 */
export function isDemoTourEnabled(): boolean {
  return process.env.NEXT_PUBLIC_ENABLE_DEMO_TOUR === "true";
}

/**
 * Excepción explícita y temporal mientras la guía no esté publicada en Shopify.
 *
 * Con el recorrido encendido, la guía de Inseparables se sirve desde el
 * borrador local si Shopify no la devuelve. Solo aplica a ese libro y
 * desaparece en cuanto la guía exista en Shopify o la flag se apague.
 */
export function withDemoGuideFallback(repository: CatalogRepository): CatalogRepository {
  if (!isDemoTourEnabled()) return repository;

  return {
    ...repository,
    async getGuide(slug) {
      const guide = await repository.getGuide(slug);
      if (guide) return guide;
      if (slug !== DEMO_GUIDE_BOOK_SLUG) return null;
      return localDraftCatalog.getGuide(slug);
    },
    async getGuideForBook(bookSlug) {
      const guide = await repository.getGuideForBook(bookSlug);
      if (guide) return guide;
      if (bookSlug !== DEMO_GUIDE_BOOK_SLUG) return null;
      return localDraftCatalog.getGuideForBook(bookSlug);
    },
  };
}
