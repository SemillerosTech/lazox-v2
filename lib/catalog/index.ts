import { getCatalogSource } from "@/lib/shopify/config";

import { withReadingGuides } from "./reading-guides";
import { withDemoGuideFallback } from "./demo-guide";
import { localDraftCatalog } from "./local-draft";
import { shopifyCatalog } from "./shopify";
import type { CatalogRepository } from "./types";

export type { CatalogRepository } from "./types";

/**
 * Selección explícita de la fuente de catálogo.
 *
 * No hay fallback silencioso: si LAZOX_CATALOG_SOURCE=shopify y la
 * configuración falta, el error se propaga. Si la fuente es local-draft, los
 * datos viven en lib/data y la compra es de demostración.
 *
 * Con el recorrido guiado encendido, la guía de Inseparables se sirve desde el
 * borrador local mientras Shopify no la publique. Es una excepción explícita
 * limitada a ese libro (ver ./demo-guide.ts). Además, withReadingGuides incorpora
 * explícitamente el paquete editorial versionado en ambos modos (ver lib/guides/README.md).
 */
export const catalogSource = getCatalogSource();

export const catalog: CatalogRepository = withReadingGuides(
  catalogSource === "shopify" ? withDemoGuideFallback(shopifyCatalog) : localDraftCatalog,
);
