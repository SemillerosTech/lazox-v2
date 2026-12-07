import { NextResponse } from "next/server";

import { catalog } from "@/lib/catalog";
import { DEMO_GUIDE_BOOK_SLUG, isDemoTourEnabled } from "@/lib/catalog/demo-guide";

export const dynamic = "force-dynamic";

/**
 * Libro de ejemplo para la práctica del recorrido.
 *
 * Se carga al iniciar el recorrido para no consultar Shopify durante el build.
 * Sin la flag encendida, la ruta no existe.
 */
export async function GET() {
  if (!isDemoTourEnabled()) {
    return NextResponse.json({ error: "not-found" }, { status: 404 });
  }

  try {
    const book = await catalog.getBook(DEMO_GUIDE_BOOK_SLUG);
    if (!book) {
      return NextResponse.json({ error: "not-found" }, { status: 404 });
    }

    return NextResponse.json({ book }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
