import type { ReactNode } from "react";

import { GuideDownloadTourProvider } from "@/features/guide-download-tour/guide-download.context";
import { DemoTourMount } from "@/features/demo-tour/demo-tour-mount";
import { CartProvider } from "@/lib/cart/cart-context";
import { PracticeModeProvider } from "@/lib/cart/practice-mode";
import { catalog, catalogSource } from "@/lib/catalog";
import { WhatsAppProvider } from "@/lib/whatsapp-context";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const isLocalDraft = catalogSource === "local-draft";
  // El recorrido es público: se monta con la flag, aunque el catálogo sea Shopify.
  const demoTourEnabled = process.env.NEXT_PUBLIC_ENABLE_DEMO_TOUR === "true";
  // En Shopify la compra está cerrada. El libro de práctica se carga al iniciar
  // el recorrido, no aquí, para no consultar Shopify durante el build.
  const books = isLocalDraft ? await catalog.listBooks() : [];

  return (
    <PracticeModeProvider>
      <CartProvider books={books} enabled={isLocalDraft}>
        <WhatsAppProvider>
          <GuideDownloadTourProvider>
            {children}
            <DemoTourMount enabled={demoTourEnabled} />
          </GuideDownloadTourProvider>
        </WhatsAppProvider>
      </CartProvider>
    </PracticeModeProvider>
  );
}
