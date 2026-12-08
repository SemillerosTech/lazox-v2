import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ButtonLink } from "@/components/button-link";
import { EmptyState } from "@/components/empty-state";
import { GuideDownloadTourButton } from "@/features/guide-download-tour/guide-download.button";
import { catalog } from "@/lib/catalog";
import type { Guide } from "@/lib/types";

export const metadata: Metadata = {
  title: "Guías",
  description: "Guías para conversar en familia después de leer.",
};

export const dynamic = "force-dynamic";

function guideExcerpt(guide: Guide): string {
  const synopsis = guide.editions?.resumida.markdown
    .match(/(?:^|\n)## De qué trata[ \t]*\n+([\s\S]*?)(?=\n#{1,3} |\s*$)/)?.[1]
    .split(/\n\s*\n/)[0];
  const text = (synopsis || guide.synopsis || guide.conversationQuestion)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return "";
  const fragment = text.length > 180 ? text.slice(0, 180).replace(/\s+\S*$/, "") : text;
  return `${fragment.replace(/[.\s…]+$/, "")}...`;
}

export default async function GuidesPage() {
  const guides = await catalog.listGuides();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:py-14">
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Guías" }]} />

      <header className="mt-6">
        <h1 className="text-4xl font-extrabold text-brand-ink md:text-5xl">Guías</h1>
        <p className="mt-3 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-pink">
          Guía resumida y completa
        </p>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Elija una guía resumida para conversar en familia o una completa para docentes y
          mediadores. Las guías están disponibles sin registro.
        </p>
        {guides[0] && (
          <GuideDownloadTourButton
            example={{ slug: guides[0].slug, hasEditions: Boolean(guides[0].editions) }}
          />
        )}
      </header>

      {guides.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="Todavía no hay guías publicadas"
            description="Mientras llega la primera guía, puede explorar los libros y sus preguntas."
          >
            <ButtonLink href="/estantes">Ver los libros</ButtonLink>
          </EmptyState>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {guides.map((guide, index) => (
            <li key={guide.slug}>
              <Link
                href={`/guias/${guide.slug}`}
                data-guide-download-tour={index === 0 ? "first-guide" : undefined}
                className="block rounded-3xl border-2 border-border bg-background p-6 transition hover:border-brand-pink hover:shadow-lg"
              >
                <h2 className="text-2xl font-extrabold text-brand-ink">{guide.title}</h2>
                {guide.author && (
                  <p className="mt-2 text-sm font-semibold text-muted-foreground">{guide.author}</p>
                )}
                {guideExcerpt(guide) && (
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {guideExcerpt(guide)}
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
